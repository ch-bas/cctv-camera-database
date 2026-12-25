/* Camera logic + the camera spec page (#/camera/<id>) and the finder's quick-look drawer. */
'use strict';
(() => {
const { esc, kv, card, badge } = D;

/* ── How a camera's video can be reached ─────────────────────────
 * coax  — analog/HD-over-coax: only through a DVR or encoder
 * local — states RTSP or ONVIF (or nothing suggests a closed system)
 * app   — no open stream, but records locally (microSD/hub) via the maker's app
 * cloud — no open stream and no local storage */
const CLOUD_BRANDS = ['ring', 'blink', 'simplisafe', 'google', 'nest', 'arlo'];
const APP_BRANDS = ['eufy'];
D.streamAccess = c => {
  if (D.isCoax(c)) return 'coax';
  if ((c.protocols || []).some(p => p === 'rtsp' || p === 'onvif')) return 'local';
  const b = String(c.brand || '').toLowerCase();
  const st = c.storage || {};
  const local = !!(st.onboard || st.max_microsd_gb || st.nvr_compatible);
  const closed = c.cloud_dependency === 'cloud-required' || c.cloud_dependency === 'cloud-optional' || !!st.cloud || CLOUD_BRANDS.includes(b) || APP_BRANDS.includes(b);
  if (!closed) return 'local';
  if (c.cloud_dependency === 'cloud-optional' || local || APP_BRANDS.includes(b)) return 'app';
  return 'cloud';
};

/* ── Brand RTSP guide (rtsp-patterns.json) ───────────────────────── */
// Camera brand slugs whose guide is filed under another id (same maker/line).
const GUIDE_ALIASES = {
  'samsung-techwin': 'samsung', '2n': '2n-helios', 'lupus-electronics': 'lupus', 'arecont-vision': 'arecont',
  'speco-technologies': 'speco', 'bolin-technology': 'bolin', '360-vision-technology': '360-vision', 'tvt-digital': 'tvt',
};
D.guideIdFor = brand => { const s = D.slug(brand); return GUIDE_ALIASES[s] || s; };
D.rtspGuide = brand => {
  if (!D.rtsp) return null;
  const id = D.guideIdFor(brand);
  return D.rtsp.brands.find(b => b.brand_id === id) || null;
};
const TOKEN_RE = /\{(?:token|streamToken)\}/;
const FILLABLE_RE = /<N>|\{channel\}|\{NN\}|\[CHANNEL\]|\{codec\}/g;
D.rtspHasUnfilled = p => { const rest = String(p || '').replace(FILLABLE_RE, ''); return /<[^<>]+>|\[[A-Za-z_]+\]/.test(rest) || TOKEN_RE.test(rest); };
D.rtspHasToken = p => TOKEN_RE.test(String(p || ''));
D.streamKind = s => {
  const t = String(s || '').trim().toLowerCase();
  return /^main\b/.test(t) ? 'main' : /^sub\b/.test(t) ? 'sub' : /^third\b/.test(t) ? 'third' : 'other';
};
D.templatePort = (t, brand) => D.isNum(t && t.port) ? t.port : (brand && D.isNum(brand.default_port) ? brand.default_port : null);
D.bestTemplate = (templates, kind) => {
  const score = t => (t.verified !== false ? 4 : 0) + (D.rtspHasToken(t.path) ? 0 : 2) + (t.stream === kind ? 1 : 0);
  let best = null;
  for (const t of templates || []) if (D.streamKind(t.stream) === kind && (!best || score(t) > score(best))) best = t;
  return best;
};
D.rtspScheme = p => /[?&]enableSrtp\b/i.test(String(p || '')) ? 'rtsps' : 'rtsp';
/** Fill a guide path: channel placeholders, codec, credentials, token. */
D.fillPath = (p, o) => {
  const ch = Math.max(1, parseInt(o && o.channel, 10) || 1);
  const nn = String(ch).padStart(2, '0');
  return String(p || '')
    .replace(/<N>/g, String(ch)).replace(/\{channel\}/g, nn).replace(/\{NN\}/g, nn).replace(/\[CHANNEL\]/g, nn)
    .replace(/\{codec\}/g, (o && o.codec) || 'H264')
    .replace(/\{(?:token|streamToken)\}/g, (o && o.token) || 'YOUR_TOKEN');
};
/** Full URL for a guide template. Port is omitted when the data has none. */
D.guideUrl = (path, port, o) => {
  const x = o || {};
  const auth = x.user || x.pass ? `${encodeURIComponent(x.user || '')}${x.pass ? ':' + encodeURIComponent(x.pass) : ''}@` : '';
  const p = D.isNum(x.port) ? x.port : port;
  return `${D.rtspScheme(path)}://${auth}${x.ip || '192.168.1.100'}${p != null ? ':' + p : ''}${D.fillPath(path, x)}`;
};
/** Brand-level main/sub template URLs ({user}/{pass}/{ip} kept as variables)
 *  for a camera whose own record has no RTSP template. */
D.brandFallback = brand => {
  const g = D.rtspGuide(brand);
  if (!g || g.status !== 'verified' || !(g.templates || []).length) return null;
  const usable = g.templates.filter(t => !D.rtspHasUnfilled(t.path));
  const main = D.bestTemplate(usable, 'main');
  if (!main) return null;
  const sub = D.bestTemplate(usable.filter(t => t !== main), 'sub');
  const tpl = t => { const port = D.templatePort(t, g); return `${D.rtspScheme(t.path)}://{user}:{pass}@{ip}${port != null ? ':' + port : ''}${D.fillPath(t.path, {})}`; };
  return { rtsp_url_template: tpl(main), best_substream: sub ? tpl(sub) : null, guide: g, source: main.source };
};
/** Replace {ip}/{user}/{pass} in a dataset URL template. Empty fields keep the placeholder. */
D.fillTemplate = (tpl, o) => {
  const x = o || {};
  return String(tpl || '')
    .replace(/\{ip\}/g, x.ip || '{ip}')
    .replace(/\{user\}/g, x.user ? encodeURIComponent(x.user) : '{user}')
    .replace(/\{pass\}/g, x.pass ? encodeURIComponent(x.pass) : '{pass}');
};

/* ── Streams ─────────────────────────────────────────────────────── */
const WXH = /(\d{2,5})\s*[x×]\s*(\d{2,5})/;
const PRIMARY_SUB = /\bsub|second|\b2nd\b|fluent|mobile|^stream ?2\b/i;
const isSubName = n => !!n && !/main|thermal|optical/i.test(n) && (PRIMARY_SUB.test(n) || /third|fourth|\b3rd\b|\b4th\b|stream ?[3-9]/i.test(n));
/** Secondary streams with a known WxH; the primary sub (what best_substream points at) first. */
D.substreams = c => {
  const streams = (c.video && c.video.streams) || [];
  const out = [], rest = [];
  let primaryDone = false;
  for (const s of streams) {
    const name = String((s && s.name) || '').trim();
    if (!isSubName(name)) continue;
    const m = WXH.exec(String(s.resolution || ''));
    if (!m) continue;
    const fact = { name, width: +m[1], height: +m[2], fps: D.isNum(s.fps) && s.fps > 0 ? s.fps : null, codec: s.codec || null };
    if (!primaryDone && PRIMARY_SUB.test(name)) { fact.primary = true; primaryDone = true; out.push(fact); }
    else (PRIMARY_SUB.test(name) ? out : rest).push(fact);
  }
  return out.concat(rest);
};

/* ── Frigate YAML for one camera ─────────────────────────────────
 * Default layout follows current Frigate docs: go2rtc restreams the camera
 * once, Frigate reads the local restream; record on main, detect on the sub.
 * Detect size comes only from a real substream resolution, fps capped at 5.
 * A community-verified config keeps the tested shape (direct inputs). */
D.frigateName = c => (String(c.id || 'camera').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')) || 'camera';
const yamlScalar = v => (v === '' || /: |\s#|^[\s\-?:,[\]{}#&*!|>'"%@`]|\s$/.test(v)) ? `'${v.replace(/'/g, "''")}'` : v;
D.frigateSettings = c => {
  const f = (c.configs && c.configs.frigate) || null;
  if (f && f.rtsp_url_template) return { f, main: f.rtsp_url_template, sub: f.best_substream || null, verified: f.verified === true, brandDefault: false };
  const fb = D.streamAccess(c) === 'local' ? D.brandFallback(c.brand) : null;
  if (fb) return { f: f || {}, main: fb.rtsp_url_template, sub: fb.best_substream, verified: false, brandDefault: true, guide: fb.guide };
  if (f && f.verified === true && f.detect) return { f, main: null, sub: null, verified: true, brandDefault: false };
  return null;
};
D.frigateYaml = (c, opts) => {
  const o = opts || {};
  const s = D.frigateSettings(c);
  if (!s) return null;
  const name = o.name || D.frigateName(c);
  const fill = u => u ? D.fillTemplate(u, o.creds) : u;
  const main = fill(s.main), sub = fill(s.sub);
  const f = s.f || {};
  const direct = s.verified || f.recommended_stream_type === 'rtsp' || f.recommended_stream_type === 'ffmpeg';
  let detect = null;
  if (s.verified) detect = f.detect || null;
  else if (sub) {
    const ps = D.substreams(c).find(x => x.primary);
    if (ps) detect = { width: ps.width, height: ps.height, fps: ps.fps ? Math.min(5, ps.fps) : null };
  }
  const go2rtc = [], cam = [];
  cam.push(`  ${name}:`, '    ffmpeg:', '      inputs:');
  if (direct) {
    if (main) cam.push(`        - path: ${yamlScalar(main)}`, `          roles: [${sub ? 'record' : 'detect, record'}]`);
    if (sub) cam.push(`        - path: ${yamlScalar(sub)}`, '          roles: [detect]');
  } else {
    if (main) {
      go2rtc.push(`    ${name}:`, `      - ${yamlScalar(main)}`);
      if (sub) go2rtc.push(`    ${name}_sub:`, `      - ${yamlScalar(sub)}`);
      cam.push(`        - path: rtsp://127.0.0.1:8554/${name}`, '          input_args: preset-rtsp-restream', `          roles: [${sub ? 'record' : 'detect, record'}]`);
      if (sub) cam.push(`        - path: rtsp://127.0.0.1:8554/${name}_sub`, '          input_args: preset-rtsp-restream', '          roles: [detect]');
    }
  }
  if (detect && (detect.width || detect.height || detect.fps)) {
    cam.push('    detect:');
    if (!s.verified) cam.push("      # sized to this camera's substream spec");
    if (detect.width) cam.push(`      width: ${detect.width}`);
    if (detect.height) cam.push(`      height: ${detect.height}`);
    if (detect.fps) cam.push(`      fps: ${detect.fps}`);
  }
  if (!s.verified && c.type === 'ptz' && D.isNum(f.onvif_port) && (c.protocols || []).includes('onvif')) {
    const cr = o.creds || {};
    cam.push('    onvif:', `      host: '${cr.ip || '{ip}'}'`, `      port: ${f.onvif_port}`, `      user: '${cr.user || '{user}'}'`, `      password: '${cr.pass || '{pass}'}'`);
    if (f.autotracking === true) cam.push('      # Supports Frigate autotracking: https://docs.frigate.video/configuration/autotracking');
  }
  if (!s.verified && main) cam.push('    # Frigate records nothing until recording is enabled:', '    # record:', '    #   enabled: true');
  return { go2rtc, cam, verified: s.verified, brandDefault: s.brandDefault, direct, guide: s.guide };
};
/** Full YAML document for one or more cameras ({cam, name, creds} items). */
D.frigateDoc = (items, header) => {
  const parts = items.map(it => ({ it, y: D.frigateYaml(it.cam, { name: it.name, creds: it.creds }) })).filter(x => x.y);
  if (!parts.length) return null;
  const L = [header || '# Frigate NVR config'];
  const g = parts.flatMap(p => p.y.go2rtc);
  if (g.length) L.push('go2rtc:', '  streams:', ...g);
  L.push('cameras:', ...parts.flatMap(p => p.y.cam));
  return L.join('\n');
};

/* ── Bandwidth stream estimate input (only from stated specs) ───── */
const toCodec = raw => { const c = String(raw || '').toUpperCase(); return c.includes('265') ? 'H.265' : c.includes('264') ? 'H.264' : c.includes('JPEG') ? 'MJPEG' : null; };
D.cameraStream = c => {
  const streams = (c.video && c.video.streams) || [];
  const mains = streams.filter(s => /main/i.test((s && s.name) || ''));
  const main = mains.find(s => !/thermal/i.test(s.name || '')) || mains[0] || (streams.length === 1 ? streams[0] : null);
  const m = WXH.exec(String((main && main.resolution) || ''));
  const width = m ? +m[1] : (c.resolution && c.resolution.max_width);
  const height = m ? +m[2] : (c.resolution && c.resolution.max_height);
  const fps = (main && main.fps) || (c.video && c.video.max_fps);
  const codecs = [main && main.codec, ...((c.video && c.video.codecs) || [])].map(toCodec);
  const codec = codecs.includes('H.265') ? 'H.265' : codecs.includes('H.264') ? 'H.264' : codecs.includes('MJPEG') ? 'MJPEG' : null;
  if (!width || !height || !fps || !codec) return null;
  return { width, height, fps, codec };
};

/* ── Spec text helpers ─────────────────────────────────────────── */
/** Add "mm" after each number of a free-text focal length unless a unit is already there. */
D.mm = v => {
  if (v == null || v === '') return null;
  const t = String(v).trim();
  if (/mm\b/i.test(t) || !/\d/.test(t)) return t;
  return t.split(/\s*\/\s*/).map(part => part.replace(/^(\s*\d+(?:\.\d+)?(?:\s*(?:-|–|~|to)\s*\d+(?:\.\d+)?)?)/, '$1mm')).join(' / ');
};
D.withUnitEnd = (v, unit) => {
  if (v == null || v === '') return null;
  const t = String(v).trim();
  if (unit === '°C' ? /°|℃|\d\s*[CF]\b/.test(t) : new RegExp(unit, 'i').test(t)) return t;
  const m = t.match(/^(.*?)(\s*\([^()]*\))$/);
  return m && m[1].trim() ? `${m[1].trim()} ${unit}${m[2]}` : `${t} ${unit}`;
};
D.nightText = nv => {
  if (!nv || !nv.type) return null;
  const bits = [D.nvLabel(nv.type)];
  if (D.isNum(nv.range_m)) bits.push(`up to ${nv.range_m} m`);
  if (nv.min_lux != null) bits.push(`${nv.min_lux} lux`);
  if (nv.min_lux_color != null) bits.push(`${nv.min_lux_color} lux color`);
  return bits.join(' · ');
};
D.resText = c => {
  const r = c.resolution || {};
  const bits = [];
  if (r.label) bits.push(r.label);
  if (D.isNum(r.megapixels)) bits.push(`${r.megapixels} MP`);
  if (r.max_width && r.max_height) bits.push(`${r.max_width}×${r.max_height}`);
  return bits.join(' · ') || null;
};

/** One readable paragraph built only from the record's own fields. */
D.describeCamera = c => {
  const r = c.resolution || {};
  const res = r.label || (r.megapixels ? `${r.megapixels}MP` : '');
  const env = (c.environment || []).length ? c.environment.join('/') + ' ' : '';
  let s = `The ${D.camName(c)} is a ${[res, env + (D.typeWord(c.type) || '')].filter(x => x && x.trim()).join(' ')} camera`;
  const clauses = [];
  const nv = c.night_vision;
  if (nv && nv.type && nv.type !== 'none') {
    const label = D.nvLabel(nv.type);
    const word = /^[A-Z]{2,}\b/.test(label) ? label : label.charAt(0).toLowerCase() + label.slice(1);
    clauses.push(`${word} night vision${D.isNum(nv.range_m) ? ` up to ${nv.range_m}m` : ''}${nv.min_lux != null ? ` (down to ${nv.min_lux} lux)` : ''}${nv.min_lux_color != null ? ` (color down to ${nv.min_lux_color} lux)` : ''}`);
  }
  const water = String(c.ip_rating || '').match(/^IP\s*[0-6X](\d)/i);
  const ipWord = water && Number(water[1]) >= 5 ? 'weatherproof' : 'ingress-protection';
  if (c.ip_rating) clauses.push(`an ${c.ip_rating} ${ipWord} rating${c.ik_rating ? ` and ${c.ik_rating} impact resistance` : ''}`);
  else if (c.ik_rating) clauses.push(`${c.ik_rating} impact resistance`);
  if (c.lens && c.lens.focal_length_mm) clauses.push(`a ${D.mm(c.lens.focal_length_mm)}${c.lens.varifocal ? ' varifocal' : ''} lens`);
  if (clauses.length) s += ` with ${clauses.slice(0, 2).join(' and ')}`;
  s += '.';
  const power = (c.power_source || []).map(D.powerLabel);
  const proto = (c.protocols || []).filter(p => p === 'rtsp' || p === 'onvif').map(p => p.toUpperCase());
  const second = [];
  const conn = (c.connectivity || []).map(x => x === 'ethernet' ? 'Ethernet' : x === 'wifi' ? 'Wi-Fi' : x).join('/');
  if (conn || power.length) second.push(`It ${conn ? `connects over ${conn}` : 'is'}${power.length ? `${conn ? ' and is' : ''} powered by ${power.join('/')}` : ''}`);
  if (proto.length) {
    const codec = c.video && c.video.codecs && c.video.codecs[0];
    second.push(`${second.length ? 'and streams' : 'It streams'}${codec ? ' ' + codec : ''} over ${proto.join('/')}`);
  }
  if (second.length) s += ' ' + second.join(' ') + '.';
  if (c.configs && c.configs.frigate && D.frigateSettings(c)) s += ` A ready-to-use Frigate${c.configs.home_assistant ? '/Home Assistant' : ''} configuration is included.`;
  return s;
};

/* ── Spec cards (shared by the page and the drawer) ───────────── */
D.cameraSpecCards = (c, level = 2) => {
  const lens = c.lens || {}, ptz = c.ptz || {}, v = c.video || {}, pw = c.power || {}, st = c.storage || {}, au = c.audio || {}, net = c.network || {};
  const lensText = [D.mm(lens.focal_length_mm), lens.aperture, lens.varifocal === true ? 'varifocal' : null].filter(Boolean).join(' · ');
  const imaging = kv([
    ['Type', D.typeWord(c.type)],
    ['Resolution', D.resText(c)],
    ['Sensor', c.sensor],
    ['SoC / chipset', c.soc],
    ['Lens', lensText || null],
    ['Lens count', D.isNum(lens.count) && lens.count > 1 ? String(lens.count) : null],
    ['Field of view', c.field_of_view_deg != null ? String(c.field_of_view_deg) : null],
    ['Night vision', D.nightText(c.night_vision)],
    ['PTZ autotracking', D.yesNo(ptz.autotracking)],
    ['ONVIF PTZ', D.yesNo(ptz.onvif_ptz)],
  ]);
  const video = kv([
    ['Codecs', D.list(v.codecs)],
    ['Max frame rate', D.isNum(v.max_fps) ? v.max_fps + ' fps' : null],
  ]);
  const conn = kv([
    ['Connectivity', D.list(c.connectivity, D.connLabel)],
    ['Ethernet', [D.isNum(net.ethernet_ports) ? net.ethernet_ports + ' port' + (net.ethernet_ports > 1 ? 's' : '') : null, D.isNum(net.ethernet_speed_mbps) ? net.ethernet_speed_mbps + ' Mbps' : null].filter(Boolean).join(' · ') || null],
    ['Protocols', D.list(c.protocols, p => ({ rtsp: 'RTSP', onvif: 'ONVIF', http: 'HTTP', https: 'HTTPS' }[p] || p))],
    ['Power source', D.list(c.power_source, D.powerLabel)],
    ['Power input', pw.method],
    ['Voltage', pw.voltage],
    ['PoE class', pw.poe_class != null ? String(pw.poe_class) : null],
    ['Consumption', pw.consumption_w != null ? D.withUnitEnd(pw.consumption_w, 'W') : null],
    ['Cloud dependency', c.cloud_dependency],
  ]);
  const storage = kv([
    ['Onboard storage', st.onboard === true ? (D.isNum(st.max_microsd_gb) ? `microSD up to ${st.max_microsd_gb} GB` : 'Yes') : st.onboard === false ? 'No' : (D.isNum(st.max_microsd_gb) ? `microSD up to ${st.max_microsd_gb} GB` : null)],
    ['Works with an NVR', D.yesNo(st.nvr_compatible)],
    ['Cloud storage', D.yesNo(st.cloud)],
    ['Storage notes', st.notes],
    ['Microphone', D.yesNo(au.microphone)],
    ['Speaker', D.yesNo(au.speaker)],
    ['Two-way audio', D.yesNo(au.two_way)],
  ]);
  const physical = kv([
    ['Environment', D.envText(c.environment)],
    ['IP rating', c.ip_rating],
    ['IK rating', c.ik_rating],
    ['Operating temp.', c.operating_temp_c != null ? D.withUnitEnd(c.operating_temp_c, '°C') : null],
    ['Dimensions', c.dimensions_mm != null ? (typeof c.dimensions_mm === 'object' ? JSON.stringify(c.dimensions_mm) : D.withUnitEnd(c.dimensions_mm, 'mm')) : null],
    ['Weight', D.isNum(c.weight_g) ? (c.weight_g >= 1000 ? (c.weight_g / 1000) + ' kg' : c.weight_g + ' g') : (c.weight_g || null)],
  ]);
  const life = kv([
    ['Status', c.status],
    ['Released', c.release_year != null ? String(c.release_year) : null],
    ['End of sale', c.end_of_sale_year != null ? String(c.end_of_sale_year) : null],
    ['End of support', c.end_of_support_year != null ? String(c.end_of_support_year) : null],
    ['Generation', c.generation],
    ['NDAA compliant', D.yesNo(c.ndaa_compliant)],
    ['Markets', D.list(c.markets)],
    ['Aliases / SKUs', D.list(c.aliases)],
    ['Dataset id', c.id],
    ['Added to dataset', c.added],
    ['Last verified', c.last_verified],
  ]);
  return `<div class="grid grid-2">
    ${card('Imaging', imaging, level)}${card('Video', video + D.streamsTable(c, level + 1), level)}
    ${card('Connectivity & power', conn, level)}${card('Storage & audio', storage, level)}
    ${card('Physical', physical, level)}${card('Lifecycle & identity', life, level)}
  </div>`;
};
D.streamsTable = (c, level = 3) => {
  const streams = ((c.video && c.video.streams) || []).filter(Boolean);
  if (!streams.length) return '';
  const dash = '<span class="dim">—</span>';
  const known = v => v != null && String(v).trim() !== '' && String(v).trim().toLowerCase() !== 'unknown';
  const rows = streams.map(s => `<tr><td>${known(s.name) ? esc(s.name) : dash}</td><td>${known(s.resolution) ? esc(String(s.resolution).replace(/\s*[x×]\s*/i, '×')) : dash}</td><td>${D.isNum(s.fps) ? esc(s.fps) : dash}</td><td>${known(s.codec) ? esc(s.codec) : dash}</td></tr>`).join('');
  return `<h${level} class="sub">Streams</h${level}><div class="dt-wrap"><table class="dt"><thead><tr><th>Stream</th><th>Resolution</th><th>FPS</th><th>Codec</th></tr></thead><tbody>${rows}</tbody></table></div>`;
};
D.cameraBadges = c => {
  const b = [];
  if (c.status === 'discontinued') b.push(badge('Discontinued', 'badge-bad'));
  else if (c.status === 'announced') b.push(badge('Announced', 'badge-warn'));
  else if (c.status === 'available') b.push(badge('Available', 'badge-ok'));
  if (c.type) b.push(badge(c.type, 'badge-type'));
  if (c.ndaa_compliant === true) b.push(badge('NDAA compliant', 'badge-ok'));
  else if (c.ndaa_compliant === false) b.push(badge('Not NDAA compliant', 'badge-bad'));
  const f = c.configs && c.configs.frigate;
  if (f && f.verified === true) b.push(badge('Frigate verified' + (f.tested_version ? ' · ' + f.tested_version : ''), 'badge-ok'));
  else if (f) b.push(badge('Frigate config', 'badge-info'));
  if (c.configs && c.configs.home_assistant) b.push(badge('Home Assistant', 'badge-info'));
  if (c.configs && c.configs.blue_iris) b.push(badge('Blue Iris', 'badge-info'));
  const acc = D.streamAccess(c);
  b.push(badge({ local: 'Local stream', app: 'App / local storage', cloud: 'Cloud only', coax: 'Analog (coax)' }[acc], acc === 'local' ? 'badge-ok' : acc === 'cloud' ? 'badge-bad' : 'badge-plain'));
  if (c.soc) b.push(badge('SoC: ' + c.soc, 'badge-plain'));
  if ((c.community_notes || []).length) b.push(badge(c.community_notes.length + ' community note' + (c.community_notes.length > 1 ? 's' : ''), 'badge-plain'));
  return `<div class="badges">${b.join('')}</div>`;
};
const ACCESS_NOTE = {
  coax: 'Analog / HD-over-coax camera: it has no IP stream of its own. Connect it to a DVR or encoder and take the RTSP stream from that device.',
  app: 'No RTSP or ONVIF is stated: this camera is used through the maker\'s app, recording locally (microSD or hub).',
  cloud: 'No RTSP or ONVIF and no local storage are stated: the maker\'s cloud service is the only way to view or record.',
};

/* ── Integration section (RTSP builder + Frigate/HA/Blue Iris) ──── */
D.creds = { ip: '', user: '', pass: '' };
function integrationHtml(c, level = 2) {
  const subTag = `h${level + 1}`;
  const cfg = c.configs || {};
  const f = cfg.frigate;
  const acc = D.streamAccess(c);
  const fs = D.frigateSettings(c);
  let out = '';
  if (ACCESS_NOTE[acc]) out += `<div class="notice info">${esc(ACCESS_NOTE[acc])}</div>`;
  if (fs && fs.main) {
    out += `<${subTag} class="sub">RTSP URL builder</${subTag}>
      <p class="muted small">Fill in your camera's address and login; the fields stay on this page and are never sent anywhere.</p>
      <div class="fields" style="margin:8px 0">
        <label class="field"><span>IP address / host</span><input data-cred="ip" value="${esc(D.creds.ip)}" placeholder="192.168.1.100" autocomplete="off"></label>
        <label class="field"><span>Username</span><input data-cred="user" value="${esc(D.creds.user)}" placeholder="admin" autocomplete="off"></label>
        <label class="field"><span>Password</span><input data-cred="pass" type="password" value="${esc(D.creds.pass)}" placeholder="password" autocomplete="off"></label>
      </div>
      <div id="rtsp-out"></div>
      ${fs.brandDefault ? `<p class="muted small">This record has no RTSP template of its own; the URLs above come from the <a href="#/rtsp/${esc(fs.guide.brand_id)}">${esc(fs.guide.brand)} RTSP guide</a>. Check them against your camera.</p>` : ''}`;
  }
  if (fs) {
    out += `<${subTag} class="sub">Frigate${fs.verified ? ' ' + badge('Community-verified', 'badge-ok') : ''}</${subTag}>
      ${fs.verified && f && (f.tested_by || f.tested_version) ? `<p class="muted small">Tested${f.tested_by ? ' by ' + esc(f.tested_by) : ''}${f.tested_version ? ' on Frigate ' + esc(f.tested_version) : ''}. Shown exactly as tested.</p>` : ''}
      <div id="frigate-out"></div>
      ${f && f.notes ? `<p class="config-note">${esc(f.notes)}</p>` : ''}
      ${D.kv([['Recommended stream type', f && f.recommended_stream_type], ['ONVIF port', f && D.isNum(f.onvif_port) ? String(f.onvif_port) : null], ['Frigate autotracking', D.yesNo(f && f.autotracking)], ['Two-way audio (go2rtc)', D.yesNo(f && f.two_way_audio)]])}`;
  } else if (f) {
    out += `<${subTag} class="sub">Frigate</${subTag}>${f.notes ? `<p class="config-note">${esc(f.notes)}</p>` : '<p class="muted small">No stream path is recorded for this camera.</p>'}`;
  }
  const ha = cfg.home_assistant;
  if (ha) {
    out += `<${subTag} class="sub">Home Assistant</${subTag}>${D.kv([
      ['Integration', ha.integration], ['Connection', ha.connection_type], ['Doorbell button event', D.yesNo(ha.doorbell_button)],
      ['Two-way audio', D.yesNo(ha.two_way_audio)], ['ONVIF events', D.yesNo(ha.onvif_events)]])}${ha.notes ? `<p class="config-note">${esc(ha.notes)}</p>` : ''}`;
  }
  const bi = cfg.blue_iris;
  if (bi) out += `<${subTag} class="sub">Blue Iris</${subTag}>${D.kv([['Camera profile', bi.profile]])}${bi.notes ? `<p class="config-note">${esc(bi.notes)}</p>` : ''}`;
  return out ? card('Streams & integrations', out, level) : '';
}
function wireIntegration(root, c) {
  const fs = D.frigateSettings(c);
  const draw = () => {
    const ro = root.querySelector('#rtsp-out');
    if (ro && fs && fs.main) {
      ro.innerHTML = `<div class="muted small">Main stream</div>${D.code(D.fillTemplate(fs.main, D.creds))}` +
        (fs.sub ? `<div class="muted small">Substream</div>${D.code(D.fillTemplate(fs.sub, D.creds))}` : '');
    }
    const fo = root.querySelector('#frigate-out');
    if (fo) {
      const doc = D.frigateDoc([{ cam: c, creds: D.creds }], fs && fs.verified ? '# Frigate NVR config — community-verified (as tested)' : '# Frigate NVR config — go2rtc restream');
      fo.innerHTML = doc ? D.code(doc, { yaml: true }) : '';
    }
  };
  root.querySelectorAll('[data-cred]').forEach(inp => inp.addEventListener('input', () => { D.creds[inp.dataset.cred] = inp.value.trim(); draw(); }));
  draw();
}

function notesHtml(c, level = 2) {
  const notes = (c.community_notes || []).filter(n => n && n.note);
  if (!notes.length) return '';
  return card('Community notes', '<p class="muted small" style="margin-bottom:8px">Reported by users, kept separate from datasheet specs.</p>' + notes.map(n => `<div class="note-card">${esc(n.note)}
    <div class="meta">${[n.category ? badge(n.category, 'badge-plain') : '', n.firmware ? 'Firmware ' + esc(n.firmware) : '', n.reported_by ? 'by ' + esc(n.reported_by) : '', n.date ? esc(n.date) : '', n.source ? D.ext(n.source, 'source') : ''].filter(Boolean).join(' · ')}</div></div>`).join(''), level);
}
function sourcesHtml(c, level = 2) {
  const src = (c.sources || []).filter(Boolean);
  if (!src.length && !c.last_verified) return '';
  return card('Sources', src.map(s => `<div style="word-break:break-all">${D.ext(s)}</div>`).join('') + (c.last_verified ? `<p class="muted small" style="margin-top:8px">Last verified ${esc(c.last_verified)}</p>` : ''), level);
}

/* ── Recorder compatibility (lazy: needs nvrs.json) ─────────────── */
const FORMAT_RE = [
  [/\b(hd-?)?tvi\b/i, 'hd-tvi'], [/\b(hd-?)?cvi\b/i, 'hdcvi'], [/\bahd\b/i, 'ahd'],
  [/\b(cvbs|960h|composite|ntsc|pal)\b|\b\d{3,4}\s*(tvl|tv\s*lines?)\b/i, 'cvbs'],
];
D.FORMAT_LABEL = { 'hd-tvi': 'HD-TVI', hdcvi: 'HDCVI', ahd: 'AHD', cvbs: 'CVBS' };
D.cameraFormats = c => {
  if (!D.isCoax(c)) return [];
  const text = JSON.stringify([c.model, c.aliases, c.features, c.protocols, c.video, c.resolution && c.resolution.label]);
  return FORMAT_RE.filter(([re]) => re.test(text)).map(([, k]) => k);
};
D.recClosed = r => (r.compatible_cameras || []).length > 0;
D.recSize = r => ((r.channels && r.channels.ip) || 0) + ((r.channels && r.channels.analog) || 0);
D.recOrder = (a, b) => Number(a.status === 'discontinued') - Number(b.status === 'discontinued') || D.recSize(a) - D.recSize(b) || String(a.model).localeCompare(String(b.model), 'en', { numeric: true });
const recFitsMp = (r, mp) => !(r.video && D.isNum(r.video.max_camera_mp)) || r.video.max_camera_mp + 0.05 >= mp;
const recOnvif = r => (r.protocols || []).includes('onvif');
D.camMpInt = c => Math.max(1, Math.round(D.mp(c) || 0));
D.listedRecorders = c => {
  const out = D.nvrs.filter(r => D.recClosed(r) && r.compatible_cameras.includes(c.id));
  for (const id of (c.storage && c.storage.compatible_recorders) || []) { const r = D.nvrById.get(id); if (r && !out.includes(r)) out.push(r); }
  return out.sort(D.recOrder);
};
/** Expected recorder matches for a camera, from stated specs only (a guide, not a guarantee). */
D.compatForCamera = c => {
  const mp = D.camMpInt(c);
  const listed = D.listedRecorders(c);
  const named = listed.filter(r => !D.recClosed(r)).map(r => r.id);
  const ctx = { cam: listed.length ? c.id : null, rec: named.length ? named.join(',') : null };
  if (D.isIp(c)) {
    const acc = D.streamAccess(c);
    const recordable = (acc !== 'app' && acc !== 'cloud') || (c.storage && c.storage.nvr_compatible === true);
    const hasLocal = (c.protocols || []).some(p => p === 'rtsp' || p === 'onvif');
    const generic = recordable && !(listed.length && !hasLocal);
    if (!generic && !listed.length) return null;
    const camOnvif = (c.protocols || []).includes('onvif');
    const open = generic ? D.nvrs.filter(r => !D.recClosed(r) && ((r.channels && r.channels.ip) || 0) > 0 && recFitsMp(r, mp) && !listed.includes(r)) : [];
    const same = listed.filter(r => r.brand === c.brand).concat(open.filter(r => r.brand === c.brand).sort(D.recOrder));
    const other = listed.filter(r => r.brand !== c.brand).concat(camOnvif ? open.filter(r => r.brand !== c.brand && recOnvif(r)).sort(D.recOrder) : []);
    if (!same.length && !other.length) return null;
    return { mode: 'ip', same, other, listed, listedOnly: !generic, formats: [],
      href: generic ? D.href('/nvrs', Object.assign({ for: c.brand, foronvif: camOnvif ? 1 : null, mp }, ctx)) : D.href('/nvrs', { cam: c.id, rec: ctx.rec }) };
  }
  if (D.isCoax(c)) {
    const formats = D.cameraFormats(c);
    if (!formats.length && !listed.length) return null;
    const format = formats[0];
    const ok = format ? D.nvrs.filter(r => !D.recClosed(r) && (r.analog_formats || []).includes(format) && !listed.includes(r)).sort(D.recOrder) : [];
    if (!ok.length && !listed.length) return null;
    return { mode: 'coax', same: listed.filter(r => r.brand === c.brand).concat(ok.filter(r => r.brand === c.brand)), other: listed.filter(r => r.brand !== c.brand).concat(ok.filter(r => r.brand !== c.brand)),
      listed, formats, format, href: format ? D.href('/nvrs', Object.assign({ format }, ctx)) : D.href('/nvrs', { cam: c.id, rec: ctx.rec }) };
  }
  return null;
};
/** A few picks spread over channel counts, same brand first. */
D.spreadPicks = (lists, n) => {
  const out = [], seen = new Set();
  for (const list of lists) {
    for (const r of list) if (out.length < n && !out.includes(r) && !seen.has(D.recSize(r))) { seen.add(D.recSize(r)); out.push(r); }
    for (const r of list) if (out.length < n && !out.includes(r)) out.push(r);
  }
  return out;
};
D.recLine = r => {
  const ch = r.channels || {};
  const bits = [D.KIND_LABEL[r.kind] || r.kind, D.isNum(ch.ip) ? ch.ip + ' IP ch' : null, D.isNum(ch.analog) ? ch.analog + ' analog ch' : null].filter(Boolean).join(' · ');
  return `<li><a href="${D.nvrHref(r)}">${esc(r.brand)} ${esc(r.model)}</a> <span class="muted small">${esc(bits)}</span>${r.status === 'discontinued' ? ' ' + badge('Discontinued', 'badge-bad') : ''}</li>`;
};
D.KIND_LABEL = { nvr: 'NVR', dvr: 'DVR', hybrid: 'Hybrid DVR' };
async function compatInto(el, c, alive) {
  try { await D.loadNvrs(); } catch (e) { el.innerHTML = card('Recorders', `<p class="muted">nvrs.json could not be loaded (${esc(e.message)}).</p>`); return; }
  if (!alive()) return;
  const m = D.compatForCamera(c);
  if (!m) { el.innerHTML = card('Recorders', '<p class="muted">No recorder in the dataset can be matched to this camera from its stated specs.</p>'); return; }
  const picks = D.spreadPicks([m.listed, m.same, m.other], 6);
  const plural = (k, word) => `${D.n(k)} ${word}${k === 1 ? '' : 's'}`;
  const what = m.mode === 'ip'
    ? [m.same.length ? plural(m.same.length, esc(c.brand) + ' recorder') : null,
       m.other.length ? plural(m.other.length, (c.protocols || []).includes('onvif') && !m.listedOnly ? 'ONVIF recorder' : 'recorder') + ' from other brands' : null].filter(Boolean).join(' and ')
    : `${D.n(m.same.length + m.other.length)} DVR/hybrid recorder${m.same.length + m.other.length === 1 ? '' : 's'} that take ${esc(D.FORMAT_LABEL[m.format] || m.format || 'its format')}`;
  el.innerHTML = card('Recorders that should work', `
    <p>${what} in the dataset should record this camera${m.listed.length ? ` (including ${m.listed.length} the maker names for it)` : ''}.</p>
    ${m.formats.length > 1 ? `<p class="muted small">Stated coax formats: ${esc(m.formats.map(f => D.FORMAT_LABEL[f] || f).join(', '))}.</p>` : ''}
    <ul style="margin:8px 0 8px 18px">${picks.map(D.recLine).join('')}</ul>
    <p><a href="${esc(m.href)}">See all matching recorders →</a></p>
    <p class="muted small">Matched on stated specs (IP channels, max camera resolution, ONVIF or same brand, coax format). ONVIF only promises basic video; check events, AI and audio with the maker.</p>`);
}

/* ── Camera page ───────────────────────────────────────────────── */
D.route('camera', /^\/camera\/(.+)$/, async (el, [id], params, alive) => {
  const c = D.byId.get(id);
  if (!c) { el.innerHTML = `<div class="empty"><h2>Camera not found</h2><p>No camera with id <code>${esc(id)}</code> in this cameras.json. <a href="#/">Search the finder</a>.</p></div>`; return; }
  await D.loadRtsp();
  if (!alive()) return;
  D.setTitle(D.camName(c));
  const stream = D.cameraStream(c);
  const same = (D.byBrand.get(c.brand) || []).filter(x => x !== c && x.type === c.type)
    .sort((a, b) => Math.abs(a.megapixels - c.megapixels) - Math.abs(b.megapixels - c.megapixels)).slice(0, 8);
  const picked = D.compare.includes(c.id);
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], [c.brand, D.brandHref(c.brand)], [c.model]])}
    <h1 class="page-title">${esc(D.camName(c))}</h1>
    ${D.cameraBadges(c)}
    <p class="lead">${esc(D.describeCamera(c))}</p>
    ${c.release_notes ? `<p class="muted" style="margin-bottom:14px">${esc(c.release_notes)}</p>` : ''}
    <div class="row-flex" style="margin-bottom:18px">
      <button class="btn btn-sm ${picked ? 'btn-green' : ''}" id="cam-cmp" type="button">${picked ? '✓ In compare' : '+ Compare'}</button>
      ${stream ? `<a class="btn btn-sm" href="${D.href('/bandwidth', { w: stream.width, h: stream.height, fps: stream.fps, codec: stream.codec, camera: D.camName(c) })}">Estimate bandwidth & storage</a>` : ''}
      <a class="btn btn-sm" href="${D.href('/rtsp/' + D.guideIdFor(c.brand))}">${esc(c.brand)} RTSP guide</a>
      <button class="btn btn-sm" id="cam-json" type="button">↓ JSON record</button>
    </div>
    ${D.cameraSpecCards(c)}
    ${(c.features || []).length ? `<div class="card" style="margin-top:14px"><h2 class="card-title">Features</h2><div class="features-list">${c.features.map(f => `<span class="feature-tag">${esc(f)}</span>`).join('')}</div></div>` : ''}
    <div style="margin-top:14px">${integrationHtml(c)}</div>
    <div style="margin-top:14px">${notesHtml(c)}</div>
    <div style="margin-top:14px" id="cam-compat"><div class="card"><h2 class="card-title">Recorders</h2><p class="muted">Loading recorders…</p></div></div>
    <div style="margin-top:14px">${sourcesHtml(c)}</div>
    ${same.length ? `<h2 class="sec">More ${esc(c.brand)} ${esc(D.typeWord(c.type))} cameras</h2><div class="grid grid-tiles">${same.map(x => `<a class="tile" href="${D.camHref(x)}"><div class="t-name">${esc(x.model)}</div><div class="t-meta">${esc([x.megapixels ? x.megapixels + ' MP' : null, x.nv_type !== 'unknown' ? D.nvLabel(x.nv_type) : null, x.status === 'discontinued' ? 'discontinued' : null].filter(Boolean).join(' · '))}</div></a>`).join('')}</div>
      <p style="margin-top:8px"><a href="${D.brandHref(c.brand)}">All ${esc(c.brand)} cameras →</a></p>` : ''}`;
  wireIntegration(el, c);
  D.$('cam-cmp').onclick = () => {
    if (!D.toggleCompare(c.id)) { D.flash('You can compare up to ' + D.MAX_COMPARE + ' cameras.'); return; }
    const on = D.compare.includes(c.id);
    D.$('cam-cmp').className = 'btn btn-sm' + (on ? ' btn-green' : '');
    D.$('cam-cmp').textContent = on ? '✓ In compare' : '+ Compare';
  };
  D.$('cam-json').onclick = () => D.download(JSON.stringify(D.rawCamera(c), null, 2) + '\n', c.id + '.json', 'application/json');
  compatInto(D.$('cam-compat'), c, alive);
}, { nav: 'home' });

/* ── Quick-look drawer (finder) ─────────────────────────────────── */
D.openDrawer = c => {
  D.loadRtsp().then(() => {
    D.$('drawer-content').innerHTML = `<h2>${esc(c.model)}</h2>
      <div class="drawer-brand"><a href="${D.brandHref(c.brand)}">${esc(c.brand)}</a>${c.release_year ? ' · ' + esc(c.release_year) : ''}</div>
      <div class="drawer-actions"><a class="btn btn-sm btn-primary" href="${D.camHref(c)}">Full spec page →</a></div>
      ${D.cameraBadges(c)}
      <p style="margin-bottom:14px">${esc(D.describeCamera(c))}</p>
      ${D.cameraSpecCards(c, 3).replace('grid grid-2', 'grid')}
      <div style="margin-top:14px">${integrationHtml(c, 3)}</div>
      <div style="margin-top:14px">${notesHtml(c, 3)}</div>
      <div style="margin-top:14px">${sourcesHtml(c, 3)}</div>`;
    wireIntegration(D.$('drawer-content'), c);
    D.$('overlay').classList.add('open');
    D.$('drawer').classList.add('open');
    D.$('drawer').scrollTop = 0;
  });
};
D.closeDrawer = () => { D.$('overlay').classList.remove('open'); D.$('drawer').classList.remove('open'); };
D.$('overlay').addEventListener('click', D.closeDrawer);
D.$('drawer-close').addEventListener('click', D.closeDrawer);
})();
