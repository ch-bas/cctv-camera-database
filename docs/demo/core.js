/* CCTV Camera Database — offline viewer: shared helpers, data loading, router.
 * Plain browser JavaScript, no dependencies. Every view lives in the other
 * demo/*.js files and registers itself with D.route(). */
'use strict';
const D = window.D = {};

/* ── Small helpers ─────────────────────────────────────────────── */
D.$ = id => document.getElementById(id);
D.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
D.n = x => Number(x).toLocaleString('en-US');
D.slug = b => String(b || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
D.isNum = x => typeof x === 'number' && isFinite(x);
D.yesNo = b => b === true ? 'Yes' : b === false ? 'No' : null;
/** Only http(s) links from the data become clickable. */
D.safeUrl = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : null;
D.ext = (url, text) => {
  const u = D.safeUrl(url);
  return u ? `<a href="${D.esc(u)}" target="_blank" rel="noopener noreferrer">${D.esc(text || u)}</a>` : D.esc(text || url);
};
/** Build an in-page link: D.href('/camera/x', {a: 1}) → "#/camera/x?a=1". */
D.href = (path, params) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params || {})) {
    if (v == null || v === '' || v === false) continue;
    p.set(k, v === true ? '1' : String(v));
  }
  const q = p.toString();
  return '#' + path + (q ? '?' + q : '');
};
D.camHref = c => '#/camera/' + encodeURIComponent(c.id);
D.nvrHref = r => '#/nvr/' + encodeURIComponent(r.id);
D.brandHref = brand => '#/brand/' + encodeURIComponent(D.slug(brand));

D.camName = c => {
  const b = c.brand || '', m = c.model || '';
  return m.toLowerCase().startsWith(b.toLowerCase()) ? m : (b + ' ' + m).trim();
};
D.typeWord = t => String(t || '').toLowerCase() === 'ptz' ? 'PTZ' : String(t || '');
D.POWER = { poe: 'PoE', dc: 'DC', usb: 'USB', battery: 'Battery', solar: 'Solar', 'ac-mains': 'AC' };
D.CONN = { wifi: 'WiFi', ethernet: 'Ethernet', '4g': '4G', coax: 'Coax' };
D.NV = { ir: 'IR', color: 'Color', hybrid: 'Hybrid (IR + color)', none: 'None' };
D.powerLabel = p => D.POWER[p] || p;
D.connLabel = c => D.CONN[c] || c;
D.nvLabel = t => D.NV[t] || t;
D.envLabel = e => e === 'indoor' ? 'Indoor' : e === 'outdoor' ? 'Outdoor' : e;
D.envText = env => ['indoor', 'outdoor'].filter(e => (env || []).includes(e)).map(D.envLabel).join('/');
D.list = (arr, fn) => (Array.isArray(arr) ? arr : []).map(fn || (x => x)).filter(x => x != null && x !== '').join(', ');
/** Numbers in a field-of-view text that are not angles. */
const FOV_NOT_ANGLE = [
  /\b\d+:\d+\b/,                                             // aspect ratio: 16:9
  /\b(?:ch|channels?|gen)\s*\d+(?:\/\d+)*/,                  // channel 2
  /\b(?![hvd]\d)[a-z]+-?\d+(?:\.\d+)?/,                      // lens or model name: L12, but not H110
  /\b\d+(?:x(?!\d)|f\b|-lens\b| repositionable\b)/,          // zoom or count: 30x, 4-lens
  /\b[\d.]+(?:(?:[-–~\/+,]| (?:to|or|and) )[\d.]+)*\s*(?:mm|mp|k|px|p|hz|%)(?![a-z])/, // 2.8-12 mm, 1080p, ±5%
  /\b[\d.]+(?: [-\/] [\d.]+)+\s*mm(?!\s*:)/,                 // 2.8 / 4 mm, but not "105 / 4mm: 89"
].map(r => r.source).join('|');
const FOV_NUMBER = new RegExp(`${FOV_NOT_ANGLE}|(\\d+(?:\\.\\d+)?)(?:\\s*(?:°|deg(?:rees?)?\\b))?`, 'gi');
/** Field of view with degree signs (display only): "102-31" → "102°–31°". */
D.fovText = v => v == null || v === '' ? null
  : String(v).replace(FOV_NUMBER, (m, angle) => angle ? angle + '°' : m).replace(/°\s*-\s*(?=\d+(?:\.\d+)?°)/g, '°–');
D.mp = c => (c.resolution && D.isNum(c.resolution.megapixels)) ? c.resolution.megapixels : 0;
D.isCoax = c => (c.connectivity || []).includes('coax');
D.isIp = c => (c.connectivity || []).some(x => x !== 'coax');

/** Case-insensitive match that also tolerates missing punctuation in model
 *  numbers ("ds2cd2387g2lu" finds "DS-2CD2387G2-LU"); needs 3+ letters/digits. */
D.compact = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
D.textMatch = (hay, hayCompact, q) => {
  if (!q) return true;
  if (hay.includes(q)) return true;
  const bare = D.compact(q);
  return bare.length >= 3 && hayCompact.includes(bare);
};

/** "N days ago" from an ISO date string, read as a UTC calendar day. */
D.ago = iso => {
  const t = Date.parse(String(iso || '').slice(0, 10) + 'T00:00:00Z');
  if (!isFinite(t)) return '';
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const days = Math.round((today - t) / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 7) return days + ' days ago';
  if (days < 14) return 'last week';
  if (days < 60) return Math.floor(days / 7) + ' weeks ago';
  const m = Math.floor(days / 30);
  if (m < 12) return m + ' months ago';
  const y = Math.floor(days / 365);
  return y <= 1 ? '1 year ago' : y + ' years ago';
};

/** Key/value table; rows whose value is empty are left out. */
D.kv = rows => {
  const body = rows.filter(r => r && r[1] != null && r[1] !== '' && r[1] !== false)
    .map(([k, v, raw]) => `<tr><th scope="row">${D.esc(k)}</th><td>${raw ? v : D.esc(v)}</td></tr>`).join('');
  return body ? `<table class="kv">${body}</table>` : '';
};
/** Card with a title. Pass the heading level when the card is not directly below an h1. */
D.card = (title, inner, level = 2) => inner ? `<div class="card">${title ? `<h${level} class="card-title">${D.esc(title)}</h${level}>` : ''}${inner}</div>` : '';
D.badge = (text, cls) => `<span class="badge ${cls || 'badge-plain'}">${D.esc(text)}</span>`;
D.crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map(([t, h]) => h ? `<a href="${D.esc(h)}">${D.esc(t)}</a>` : `<span>${D.esc(t)}</span>`).join('<span class="sep">›</span>')}</nav>`;

/* ── YAML / code blocks with a copy button ─────────────────────── */
D.hlYaml = text => D.esc(text).split('\n').map(line => {
  if (/^\s*#/.test(line)) return `<span class="c-com">${line}</span>`;
  const m = line.match(/^(\s*-?\s*)([A-Za-z0-9_\-.]+)(:)(.*)$/);
  if (!m) return line;
  let rest = m[4];
  const com = rest.indexOf(' #');
  let tail = '';
  if (com >= 0) { tail = `<span class="c-com">${rest.slice(com)}</span>`; rest = rest.slice(0, com); }
  return `${m[1]}<span class="c-key">${m[2]}</span>${m[3]}${rest.trim() ? `<span class="c-val">${rest}</span>` : rest}${tail}`;
}).join('\n');
D.code = (text, opts) => {
  const o = opts || {};
  const body = o.yaml ? D.hlYaml(text) : D.esc(text);
  return `<div class="code"${o.id ? ` id="${o.id}"` : ''}><button type="button" class="btn btn-sm copy-btn" data-copy>Copy</button><code>${body}</code></div>`;
};
D.copyText = async text => {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall through */ }
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove();
  return ok;
};
document.addEventListener('click', async e => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const src = btn.dataset.copy ? D.$(btn.dataset.copy) : btn.closest('.code').querySelector('code');
  if (!src) return;
  const ok = await D.copyText(src.value != null ? src.value : src.textContent);
  const old = btn.textContent;
  btn.textContent = ok ? 'Copied' : 'Copy failed';
  setTimeout(() => { btn.textContent = old; }, 1400);
});

D.download = (content, filename, mime) => {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
D.csv = (headers, rows) => [headers, ...rows].map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\n');

/* ── Data loading ──────────────────────────────────────────────── */
D.cams = [];
D.byId = new Map();
D.byBrand = new Map();     // brand name → cameras
D.brandBySlug = new Map(); // slug → brand name
const memo = {};
/** Parse a JSON response and call onProgress(received, total) in bytes as it
 *  downloads. total is null when the final size is not known: there is no
 *  Content-Length, or it counts compressed bytes while the reader sees decoded
 *  ones. Without streaming support this is a plain response.json(). */
D.readJson = (res, onProgress) => {
  if (!onProgress || !res.body || typeof res.body.getReader !== 'function' || typeof ReadableStream !== 'function') return res.json();
  const encoding = (res.headers.get('Content-Encoding') || 'identity').trim().toLowerCase();
  const length = Number(res.headers.get('Content-Length'));
  let total = encoding === 'identity' && length > 0 ? length : null;
  let received = 0;
  const reader = res.body.getReader();
  const counted = new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) { controller.close(); return; }
      received += value.byteLength;
      if (received > total) total = null; // the header was not the decoded size
      onProgress(received, total);
      controller.enqueue(value);
    },
    cancel: reason => reader.cancel(reason),
  });
  return new Response(counted).json();
};
D.progressText = (received, total) => {
  const mb = bytes => (bytes / 1048576).toFixed(1);
  return total ? `${Math.floor(received / total * 100)}% (${mb(received)} of ${mb(total)} MB)` : `${mb(received)} MB downloaded`;
};
const getJson = (url, onProgress) => fetch(url).then(r => { if (!r.ok) throw new Error(url + ': HTTP ' + r.status); return D.readJson(r, onProgress); });

D.loadCameras = onProgress => memo.cams || (memo.cams = getJson('cameras.json', onProgress).then(data => {
  const list = Array.isArray(data) ? data : (data && data.cameras) || [];
  D.cams = list.filter(c => c && c.id).map(D.prepCamera);
  for (const c of D.cams) {
    D.byId.set(c.id, c);
    if (!D.byBrand.has(c.brand)) D.byBrand.set(c.brand, []);
    D.byBrand.get(c.brand).push(c);
  }
  for (const b of D.byBrand.keys()) D.brandBySlug.set(D.slug(b), b);
  const valid = D.compare.filter(id => D.byId.has(id));
  if (valid.length !== D.compare.length) {
    D.compare = valid;
    try { localStorage.setItem('cmp', JSON.stringify(D.compare)); } catch (e) { /* storage blocked */ }
  }
  return D.cams;
}));

/** Recorders (docs/nvrs.json) — only loaded by views that need them. */
D.nvrs = null;
D.nvrById = new Map();
D.loadNvrs = () => memo.nvrs || (memo.nvrs = getJson('nvrs.json').then(data => {
  const list = Array.isArray(data) ? data : (data && data.recorders) || [];
  D.nvrs = list.filter(r => r && r.id);
  for (const r of D.nvrs) D.nvrById.set(r.id, r);
  return D.nvrs;
}).catch(err => { memo.nvrs = null; throw err; }));

/** Brand RTSP guide layer (docs/rtsp-patterns.json). Resolves to null when the
 *  file is missing; the RTSP views then derive patterns from cameras.json. */
D.rtsp = undefined;
D.loadRtsp = () => memo.rtsp || (memo.rtsp = getJson('rtsp-patterns.json')
  .then(d => { D.rtsp = d && Array.isArray(d.brands) ? d : null; return D.rtsp; })
  .catch(() => { D.rtsp = null; return null; }));

/* ── Camera prep (derived fields used by filters and tables) ───── */
D.SENSOR_TIERS = ['1/1.8" or larger', '1/2"–1/2.7"', '1/2.8"–1/3"', 'Smaller than 1/3"'];
D.sensorTier = sensor => {
  if (!sensor) return null;
  const s = String(sensor);
  const frac = s.match(/\b1\s*\/\s*(\d+(?:\.\d+)?)\s*["″”]?/);
  if (frac) {
    const d = parseFloat(frac[1]);
    if (!isFinite(d)) return null;
    if (d <= 1.8) return D.SENSOR_TIERS[0];
    if (d <= 2.7) return D.SENSOR_TIERS[1];
    if (d <= 3.2) return D.SENSOR_TIERS[2];
    return D.SENSOR_TIERS[3];
  }
  if (/\b(1|4\s*\/\s*3|2\s*\/\s*3)\s*["″”]/.test(s)) return D.SENSOR_TIERS[0];
  return null;
};
D.sensorFormat = sensor => {
  if (!sensor) return null;
  const s = String(sensor);
  const frac = s.match(/\b1\s*\/\s*(\d+(?:\.\d+)?)\s*["″”]?/);
  if (frac) { const d = parseFloat(frac[1]); return isFinite(d) ? '1/' + d + '"' : null; }
  const big = s.match(/\b(1|4\s*\/\s*3|2\s*\/\s*3)\s*(?:["″”]|[-\s]*in(?:ch(?:es)?)?\b\.?)/i);
  return big ? big[1].replace(/\s+/g, '') + '"' : null;
};
D.sensorFormatSize = label => {
  if (!label) return 0;
  const frac = label.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
  const whole = label.match(/^(\d+(?:\.\d+)?)/);
  return whole ? parseFloat(whole[1]) : 0;
};
D.prepCamera = cam => {
  const c = cam;
  c.megapixels = D.mp(c);
  c.nv_type = (c.night_vision && c.night_vision.type) || 'unknown';
  c.two_way = !!(c.audio && c.audio.two_way);
  c.sensor_tier = D.sensorTier(c.sensor);
  c.sensor_format = D.sensorFormat(c.sensor);
  const hay = [c.brand, c.model, c.type, c.id, ...(c.aliases || []), ...(c.features || [])].join(' ').toLowerCase();
  Object.defineProperty(c, '_hay', { value: hay, enumerable: false });
  Object.defineProperty(c, '_hayc', { value: D.compact(hay), enumerable: false });
  return c;
};
/** Fields the viewer adds at load time; stripped from exports. */
D.DERIVED = ['megapixels', 'nv_type', 'two_way', 'sensor_tier', 'sensor_format'];
D.rawCamera = c => { const o = {}; for (const k of Object.keys(c)) if (!D.DERIVED.includes(k)) o[k] = c[k]; return o; };

/* ── Compare picks (shared by every view; persisted in localStorage) ── */
D.MAX_COMPARE = 4;
D.compare = (() => {
  try {
    const v = JSON.parse(localStorage.getItem('cmp') || '[]');
    return Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string'))].slice(0, D.MAX_COMPARE) : [];
  } catch (e) { return []; }
})();
D.saveCompare = () => {
  try { localStorage.setItem('cmp', JSON.stringify(D.compare)); } catch (e) { /* storage blocked */ }
  D.renderTray();
  document.dispatchEvent(new CustomEvent('compare-changed'));
};
D.toggleCompare = id => {
  const i = D.compare.indexOf(id);
  if (i >= 0) D.compare.splice(i, 1);
  else if (D.compare.length < D.MAX_COMPARE) D.compare.push(id);
  else return false;
  D.saveCompare();
  return true;
};
D.renderTray = () => {
  const tray = D.$('compare-tray');
  const onCompare = (D.current || {}).name === 'compare';
  if (!D.compare.length || onCompare) { tray.hidden = true; return; }
  tray.hidden = false;
  const names = D.compare.map(id => D.byId.get(id)).filter(Boolean).map(c => c.model);
  tray.innerHTML = `<span><strong>${D.compare.length}</strong>/${D.MAX_COMPARE} picked: <span class="muted">${D.esc(names.join(', '))}</span></span>
    <a class="btn btn-sm btn-green" href="${D.href('/compare', { ids: D.compare.join(',') })}">Compare</a>
    <button class="btn btn-sm" type="button" id="tray-clear">Clear</button>`;
  D.$('tray-clear').onclick = () => { D.compare = []; D.saveCompare(); };
};

/* ── Reusable camera table with "show more" + sorting ───────────── */
const CAM_COLS = [
  { key: 'cmp', label: '' },
  { key: 'brand', label: 'Brand', sort: c => (c.brand || '').toLowerCase() },
  { key: 'model', label: 'Model', sort: c => (c.model || '').toLowerCase() },
  { key: 'type', label: 'Type', sort: c => c.type || '' },
  { key: 'mp', label: 'MP', sort: c => c.megapixels, num: true },
  { key: 'nv', label: 'Night', sort: c => c.nv_type },
  { key: 'ip', label: 'IP', sort: c => c.ip_rating || '' },
  { key: 'power', label: 'Power', sort: c => (c.power_source || []).join(',') },
  { key: 'cfg', label: 'Frigate', sort: c => (c.configs && c.configs.frigate) ? (c.configs.frigate.verified ? 2 : 1) : 0, num: true },
  { key: 'added', label: 'Added', sort: c => c.added || '' },
];
D.camCell = (c, key) => {
  switch (key) {
    case 'cmp': return `<td class="check-cell"><input type="checkbox" class="row-check" data-cmp="${D.esc(c.id)}" ${D.compare.includes(c.id) ? 'checked' : ''} aria-label="Pick for compare" /></td>`;
    case 'brand': return `<td class="brand-cell">${D.esc(c.brand)}</td>`;
    case 'model': return `<td class="model-cell"><a href="${D.camHref(c)}">${D.esc(c.model)}</a></td>`;
    case 'type': return `<td>${c.type ? `<span class="badge badge-type">${D.esc(c.type)}</span>` : '<span class="dim">—</span>'}</td>`;
    case 'mp': return `<td class="${c.megapixels >= 8 ? 'mp-4k' : c.megapixels >= 3 ? 'mp-mid' : 'mp-low'}">${c.megapixels ? D.esc(c.megapixels) + ' MP' : '—'}</td>`;
    case 'nv': return `<td>${c.nv_type !== 'unknown' ? D.esc(D.nvLabel(c.nv_type)) : '<span class="dim">—</span>'}</td>`;
    case 'ip': return `<td>${c.ip_rating ? D.esc(c.ip_rating) : '<span class="dim">—</span>'}</td>`;
    case 'power': return `<td>${D.esc(D.list(c.power_source, D.powerLabel)) || '<span class="dim">—</span>'}</td>`;
    case 'cfg': {
      const f = c.configs && c.configs.frigate;
      return `<td>${f ? (f.verified === true ? D.badge('Verified', 'badge-ok') : D.badge('Config', 'badge-info')) : '<span class="dim">—</span>'}</td>`;
    }
    case 'added': return `<td class="muted">${D.esc(c.added || '—')}</td>`;
    default: return '<td></td>';
  }
};
/** Render `cams` into `el` as a sortable table, `step` rows at a time. */
D.cameraTable = (el, cams, opts) => {
  const o = Object.assign({ step: 50, cols: ['cmp', 'brand', 'model', 'type', 'mp', 'nv', 'ip', 'power', 'cfg'], empty: 'No cameras.' }, opts || {});
  const cols = CAM_COLS.filter(c => o.cols.includes(c.key));
  let shown = o.step, sortKey = null, dir = 1, rows = cams.slice();
  const draw = () => {
    if (!rows.length) { el.innerHTML = `<div class="empty"><p>${D.esc(o.empty)}</p></div>`; return; }
    const head = cols.map(c => `<th${c.sort ? ` class="sortable${sortKey === c.key ? ' sorted' : ''}" data-sort="${c.key}"` : ''} scope="col">${c.label}${sortKey === c.key ? (dir > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('');
    const body = rows.slice(0, shown).map(c => `<tr>${cols.map(col => D.camCell(c, col.key)).join('')}</tr>`).join('');
    el.innerHTML = `<div class="dt-wrap"><table class="dt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
      ${rows.length > shown ? `<div class="more-row"><button class="btn btn-sm" type="button" data-more>Show ${D.n(Math.min(o.step, rows.length - shown))} more</button> <span class="muted small">${D.n(shown)} of ${D.n(rows.length)}</span></div>` : ''}</div>`;
  };
  el.onclick = e => {
    const th = e.target.closest('th[data-sort]');
    if (th) {
      const col = cols.find(c => c.key === th.dataset.sort);
      dir = sortKey === col.key ? -dir : (col.num ? -1 : 1);
      sortKey = col.key;
      rows.sort((a, b) => { const x = col.sort(a), y = col.sort(b); return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * dir; });
      draw(); return;
    }
    if (e.target.closest('[data-more]')) { shown += o.step; draw(); return; }
    const cb = e.target.closest('[data-cmp]');
    if (cb && !D.toggleCompare(cb.dataset.cmp)) { cb.checked = false; alertLimit(cb); }
  };
  draw();
  return { set(list) { rows = list.slice(); shown = o.step; sortKey = null; draw(); } };
};
const alertLimit = el => { el.title = 'Up to ' + D.MAX_COMPARE + ' cameras'; el.blur(); D.flash('You can compare up to ' + D.MAX_COMPARE + ' cameras. Remove one first.'); };
D.flash = msg => {
  let t = D.$('flash');
  if (!t) { t = document.createElement('div'); t.id = 'flash'; t.className = 'tray'; t.style.bottom = '70px'; document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false;
  clearTimeout(D._flashT); D._flashT = setTimeout(() => { t.hidden = true; }, 2600);
};

/* ── Router ────────────────────────────────────────────────────── */
const routes = [];
/** Register a view: pattern is a RegExp over the path ("/camera/abc"). */
D.route = (name, pattern, render, opts) => routes.push({ name, pattern, render, nav: (opts && opts.nav) || name });
D.parseHash = () => {
  let h = location.hash.replace(/^#/, '');
  // Old demo links (#q=…&brand=…) still open the finder with those filters.
  if (!h.startsWith('/')) h = '/?' + h;
  const qi = h.indexOf('?');
  const path = (qi >= 0 ? h.slice(0, qi) : h).replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(qi >= 0 ? h.slice(qi + 1) : '');
  return { path, params };
};
/** Replace the current URL's query (no history entry, no re-render). */
D.setParams = params => {
  const { path } = D.parseHash();
  history.replaceState(null, '', D.href(path, params));
};
let renderToken = 0;
const homeScroll = { y: 0 };
D.dispatch = async () => {
  const { path, params } = D.parseHash();
  const prev = D.current;
  if (prev && prev.name === 'home') homeScroll.y = window.scrollY;
  let match = null, route = null;
  for (const r of routes) { match = path.match(r.pattern); if (match) { route = r; break; } }
  if (!route) { route = routes.find(r => r.name === 'notfound'); match = [path]; }
  D.current = { name: route.name, path, params };
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.nav === route.nav));
  D.closeDrawer && D.closeDrawer();
  const home = D.$('view-home'), page = D.$('view-page');
  const token = ++renderToken;
  if (route.name === 'home') {
    page.hidden = true; page.innerHTML = '';
    home.hidden = false;
    route.render(params);
    window.scrollTo(0, prev && prev.name !== 'home' ? homeScroll.y : 0);
  } else {
    home.hidden = true; page.hidden = false;
    page.innerHTML = '<div class="loading">Loading…</div>';
    if (!prev || prev.path !== path) window.scrollTo(0, 0);
    try {
      await route.render(page, match.slice(1).map(s => { try { return decodeURIComponent(s); } catch (e) { return s; } }), params, () => token === renderToken);
    } catch (err) {
      if (token === renderToken) page.innerHTML = `<div class="empty"><h2>Could not render this view</h2><p>${D.esc(err && err.message || err)}</p></div>`;
      console.error(err);
    }
  }
  if (token === renderToken && prev && prev.path !== path) {
    // The finder shares the site heading. Preserve its restored scroll position.
    const heading = route.name === 'home'
      ? document.querySelector('header h1')
      : page.querySelector('h1') || page.querySelector('h2, h3, h4, h5, h6');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  D.renderTray();
  document.title = (D.title || 'CCTV Camera Database') + ' (offline)';
  D.title = null;
};
D.setTitle = t => { D.title = t + ' · CCTV Camera Database'; document.title = D.title + ' (offline)'; };

D.route('notfound', /^$/, el => {
  el.innerHTML = `<div class="empty"><h2>Page not found</h2><p><a href="#/">Back to the camera finder</a></p></div>`;
});

/* ── Theme, back-to-top, start-up ──────────────────────────────── */
D.setTheme = theme => {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  const btn = D.$('theme-toggle');
  btn.textContent = next === 'dark' ? '🌙' : '☀️';
  const label = next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  btn.title = label;
  btn.setAttribute('aria-label', label);
};

function setupTheme() {
  const readSaved = () => {
    try {
      const t = localStorage.getItem('theme');
      return t === 'light' || t === 'dark' ? t : null;
    } catch (e) { return null; }
  };
  const lightScheme = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: light)')
    : null;
  let themePinned = false;

  D.$('theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    D.setTheme(theme);
    try { localStorage.setItem('theme', theme); } catch (e) { themePinned = true; }
  });
  if (lightScheme && typeof lightScheme.addEventListener === 'function') {
    lightScheme.addEventListener('change', e => {
      if (!themePinned && !readSaved()) D.setTheme(e.matches ? 'light' : 'dark');
    });
  }
  D.setTheme(readSaved() || (lightScheme && lightScheme.matches ? 'light' : 'dark'));
}

function showBootProgress(received, total) {
  const text = D.progressText(received, total), status = D.$('boot-status'), bar = D.$('boot-progress');
  if (status.textContent === text) return;
  status.textContent = text;
  if (total) { bar.max = total; bar.value = received; } else bar.removeAttribute('value');
}

D.start = async () => {
  setupTheme();
  // The hash belongs to the router, so move focus here instead of following #main.
  D.$('skip-link').addEventListener('click', e => {
    e.preventDefault();
    D.$('main').focus();
  });
  const toTop = D.$('to-top');
  window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 600; }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  setupShortcuts();
  try {
    await D.loadCameras(showBootProgress);
  } catch (err) {
    D.$('boot').innerHTML = `<div class="empty"><h2>Failed to load cameras.json</h2><p>${D.esc(err.message)}</p>
      <p>Serve this folder with a static server (for example <code>python3 -m http.server</code> inside <code>docs/</code>); browsers block <code>fetch()</code> from <code>file://</code> pages.</p></div>`;
    return;
  }
  D.$('boot').remove();
  D.$('data-meta').textContent = `${D.n(D.cams.length)} cameras · ${D.n(D.byBrand.size)} brands`;
  window.addEventListener('hashchange', D.dispatch);
  D.dispatch();
};

function setupShortcuts() {
  const dlg = D.$('shortcuts-dialog');
  const btn = D.$('shortcuts-btn');
  const closeBtn = D.$('shortcuts-close');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  let lastFocused = null;
  let gPending = false;
  let gTimer = 0;
  const clearChord = () => { gPending = false; clearTimeout(gTimer); };

  const openDialog = () => {
    clearChord();
    if (dlg.open) return;
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dlg.showModal();
  };

  dlg.addEventListener('close', () => {
    if (lastFocused && lastFocused.isConnected && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    lastFocused = null;
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  if (btn) btn.addEventListener('click', openDialog);
  if (closeBtn) closeBtn.addEventListener('click', () => dlg.close());

  const navTargets = { c: '#/', b: '#/brands', r: '#/rtsp', f: '#/frigate', n: '#/nvrs' };
  document.addEventListener('keydown', e => {
    const el = document.activeElement;
    const typing = el && (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable);
    if (typing || e.ctrlKey || e.metaKey || e.altKey) { clearChord(); return; }

    if (e.key === '?') {
      e.preventDefault();
      if (dlg.open) dlg.close();
      else openDialog();
      return;
    }
    if (dlg.open) return;

    const k = e.key.toLowerCase();
    if (gPending) {
      clearChord();
      if (navTargets[k]) {
        e.preventDefault();
        location.hash = navTargets[k];
      }
      return;
    }
    if (e.key === 'g' && !e.shiftKey) {
      gPending = true;
      gTimer = setTimeout(clearChord, 900);
    }
  });
}
