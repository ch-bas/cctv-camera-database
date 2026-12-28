/* Brands, recently added, collections, compare, RTSP guide, Frigate configs, bandwidth calculator. */
'use strict';
(() => {
const { esc, kv, card, badge } = D;
const pct = (n, total) => total ? Math.round((n / total) * 100) : 0;
const count = (arr, fn) => arr.reduce((n, x) => n + (fn(x) ? 1 : 0), 0);
/** Escape text, turning bare http(s) URLs into links. */
const linkify = text => String(text || '').split(/(https?:\/\/[^\s)<>"']+)/g).map((part, i) => i % 2 ? D.ext(part.replace(/[.,;:]+$/, '')) + esc(part.match(/[.,;:]+$/) ? part.match(/[.,;:]+$/)[0] : '') : esc(part)).join('');
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

/* ══ Brands directory (#/brands) ═══════════════════════════════ */
D.route('brands', /^\/brands$/, async (el, _m, params) => {
  await D.loadRtsp();
  D.setTitle('Brands');
  const brands = [...D.byBrand].map(([name, cams]) => ({
    name, slug: D.slug(name), n: cams.length,
    frigate: count(cams, c => c.configs && c.configs.frigate),
    guide: !!D.rtspGuide(name),
  }));
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Brands']])}
    <h1 class="page-title">Camera brands</h1>
    <p class="page-sub">${D.n(brands.length)} brands, ${D.n(D.cams.length)} cameras.</p>
    <div class="row-flex" style="margin-bottom:14px">
      <input class="input" type="search" id="b-q" placeholder="Filter brands…" style="max-width:320px" value="${esc(params.get('q') || '')}" aria-label="Filter brands">
      <div class="pills" id="b-sort">
        <button class="pill" data-s="count">Most cameras</button><button class="pill" data-s="name">A–Z</button>
      </div>
    </div>
    <div class="grid grid-tiles" id="b-grid"></div>`;
  let sort = params.get('sort') === 'name' ? 'name' : 'count';
  const draw = () => {
    const q = D.$('b-q').value.trim().toLowerCase();
    const list = brands.filter(b => !q || b.name.toLowerCase().includes(q))
      .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b.n - a.n || a.name.localeCompare(b.name));
    D.$('b-grid').innerHTML = list.map(b => `<a class="tile" href="#/brand/${esc(b.slug)}"><div class="t-name">${esc(b.name)}</div>
      <div class="t-meta">${D.n(b.n)} camera${b.n === 1 ? '' : 's'}${b.frigate ? ` · ${D.n(b.frigate)} Frigate` : ''}${b.guide ? ' · RTSP guide' : ''}</div></a>`).join('') || '<p class="muted">No brand matches.</p>';
    D.$('b-sort').querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.s === sort));
    D.setParams({ q, sort: sort === 'name' ? 'name' : null });
  };
  D.$('b-q').addEventListener('input', draw);
  D.$('b-sort').onclick = e => { const p = e.target.closest('[data-s]'); if (p) { sort = p.dataset.s; draw(); } };
  draw();
});

/* ══ Brand page (#/brand/<slug>) ═══════════════════════════════ */
D.route('brand', /^\/brand\/([^/]+)$/, async (el, [slug], params, alive) => {
  const name = D.brandBySlug.get(slug);
  if (!name) { el.innerHTML = `<div class="empty"><h2>Brand not found</h2><p><a href="#/brands">All brands</a></p></div>`; return; }
  await D.loadRtsp();
  if (!alive()) return;
  D.setTitle(name + ' cameras');
  const cams = D.byBrand.get(name);
  const n = cams.length;
  const types = new Map(); for (const c of cams) if (c.type) types.set(c.type, (types.get(c.type) || 0) + 1);
  const mps = cams.map(c => c.megapixels).filter(x => x > 0);
  const added = cams.map(c => c.added).filter(Boolean).sort();
  const frig = count(cams, c => c.configs && c.configs.frigate);
  const verified = count(cams, c => c.configs && c.configs.frigate && c.configs.frigate.verified === true);
  const rtsp = count(cams, c => (c.protocols || []).includes('rtsp'));
  const onvif = count(cams, c => (c.protocols || []).includes('onvif'));
  const ndaaT = count(cams, c => c.ndaa_compliant === true), ndaaF = count(cams, c => c.ndaa_compliant === false);
  const disc = count(cams, c => c.status === 'discontinued');
  const guide = D.rtspGuide(name);
  const ex = guide && guide.status === 'verified' ? D.bestTemplate(guide.templates || [], 'main') || (guide.templates || [])[0] : null;
  const kpi = (v, l) => `<div class="kpi"><div class="v">${v}</div><div class="l">${esc(l)}</div></div>`;
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Brands', '#/brands'], [name]])}
    <h1 class="page-title">${esc(name)} cameras</h1>
    <p class="page-sub">Everything the dataset records for ${esc(name)}.${added.length ? ` Most recent addition: ${esc(added[added.length - 1])}.` : ''}</p>
    <div class="kpis">
      ${kpi(D.n(n), 'cameras')}
      ${mps.length ? kpi(`${Math.min(...mps)}–${Math.max(...mps)}`, 'megapixel range') : ''}
      ${kpi(pct(rtsp, n) + '%', 'state RTSP')}${kpi(pct(onvif, n) + '%', 'state ONVIF')}
      ${kpi(D.n(frig), 'Frigate configs')}${verified ? kpi(D.n(verified), 'community-verified') : ''}
      ${ndaaT || ndaaF ? kpi(`${D.n(ndaaT)} / ${D.n(ndaaF)}`, 'NDAA yes / no') : ''}
      ${disc ? kpi(D.n(disc), 'discontinued') : ''}
    </div>
    <div class="grid grid-2">
      ${card('Camera types', [...types].sort((a, b) => b[1] - a[1]).map(([t, k]) => `<div style="margin-bottom:6px"><div class="row-flex small"><a href="${D.href('/', { brand: name, type: t })}">${esc(t)}</a><span class="spacer"></span><span class="muted">${D.n(k)}</span></div><div class="bar"><i style="width:${pct(k, n)}%"></i></div></div>`).join('') || '<p class="muted">No type recorded.</p>')}
      ${card('Streaming', `${guide ? `<p>RTSP guide: ${guide.status === 'verified' ? badge('Verified', 'badge-ok') : badge('No official documentation', 'badge-warn')}</p>
        ${ex ? `<p class="muted small" style="margin-top:6px">Example main stream</p>${D.code(D.guideUrl(ex.path, D.templatePort(ex, guide), {}))}` : ''}
        <p><a href="#/rtsp/${esc(guide.brand_id)}">Open the ${esc(guide.brand)} RTSP guide →</a></p>` : `<p class="muted">No brand-level RTSP guide for ${esc(name)}. Per-camera stream URLs are on each camera page where recorded.</p>`}
        <p style="margin-top:8px" id="brand-nvrs" class="muted small">Checking recorders…</p>`)}
    </div>
    <h2 class="sec">All ${esc(name)} cameras</h2>
    <div class="row-flex" style="margin-bottom:10px">
      <input class="input" type="search" id="br-q" placeholder="Filter models…" style="max-width:280px" aria-label="Filter models">
      <select id="br-type" style="max-width:180px" aria-label="Type"><option value="">All types</option>${[...types.keys()].sort().map(t => `<option>${esc(t)}</option>`).join('')}</select>
      <label class="check"><input type="checkbox" id="br-cur"> Hide discontinued</label>
      <span class="spacer"></span><a class="btn btn-sm" href="${D.href('/', { brand: name })}">Open in finder</a>
    </div>
    <div id="br-table"></div>`;
  const table = D.cameraTable(D.$('br-table'), cams, { cols: ['cmp', 'model', 'type', 'mp', 'nv', 'ip', 'power', 'cfg', 'added'] });
  const apply = () => {
    const q = D.$('br-q').value.trim().toLowerCase(), t = D.$('br-type').value, cur = D.$('br-cur').checked;
    table.set(cams.filter(c => (!t || c.type === t) && (!cur || c.status !== 'discontinued') && D.textMatch(c._hay, c._hayc, q)));
  };
  D.$('br-q').addEventListener('input', apply); D.$('br-type').addEventListener('change', apply); D.$('br-cur').addEventListener('change', apply);
  D.loadNvrs().then(nvrs => {
    if (!alive()) return;
    const k = count(nvrs, r => r.brand === name);
    const out = D.$('brand-nvrs');
    if (out) out.innerHTML = k ? `<a href="#/nvrs/${esc(slug)}">${D.n(k)} ${esc(name)} recorder${k === 1 ? '' : 's'} in the dataset →</a>` : `No ${esc(name)} recorders in the dataset.`;
  }).catch(() => { const out = D.$('brand-nvrs'); if (out) out.textContent = ''; });
}, { nav: 'brands' });

/* ══ Recently added (#/recent) ═════════════════════════════════ */
D.route('recent', /^\/recent$/, (el, _m, params) => {
  D.setTitle('Recently added cameras');
  const PILLS = { 'All': () => true, '4K+': c => c.megapixels >= 8, 'Frigate config': c => !!(c.configs && c.configs.frigate), 'Verified': c => !!(c.configs && c.configs.frigate && c.configs.frigate.verified === true) };
  const withDate = D.cams.filter(c => c.added).sort((a, b) => b.added.localeCompare(a.added) || a.brand.localeCompare(b.brand));
  let pill = PILLS[params.get('show')] ? params.get('show') : 'All';
  let days = ['7', '30', '90', '365', 'all'].includes(params.get('days')) ? params.get('days') : '30';
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Recently added']])}
    <h1 class="page-title">Recently added cameras</h1>
    <p class="page-sub">Cameras grouped by the date they entered the dataset (the <code>added</code> field).</p>
    <div class="row-flex" style="margin-bottom:12px">
      <div class="pills" id="r-pills">${Object.keys(PILLS).map(p => `<button class="pill" data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div>
      <select id="r-days" style="max-width:170px" aria-label="Time window">${[['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['365', 'Last year'], ['all', 'All time']].map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <input class="input" type="search" id="r-q" placeholder="Search brand or model…" style="max-width:260px" value="${esc(params.get('q') || '')}" aria-label="Search">
    </div>
    <p id="r-sum" class="muted small" style="margin-bottom:10px"></p>
    <div id="r-groups"></div>`;
  D.$('r-days').value = days;
  let limit = 200;
  const draw = () => {
    const q = D.$('r-q').value.trim().toLowerCase();
    const cutoff = days === 'all' ? '' : new Date(Date.now() - (+days) * 86400000).toISOString().slice(0, 10);
    const rows = withDate.filter(c => c.added >= cutoff && PILLS[pill](c) && D.textMatch(c._hay, c._hayc, q));
    D.$('r-pills').querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.p === pill));
    D.$('r-sum').textContent = rows.length ? `${D.n(rows.length)} camera${rows.length === 1 ? '' : 's'}${rows[0] ? `, newest added ${D.ago(rows[0].added)} (${rows[0].added})` : ''}.` : '';
    const groups = [];
    for (const c of rows.slice(0, limit)) { const g = groups[groups.length - 1]; if (g && g.date === c.added) g.rows.push(c); else groups.push({ date: c.added, rows: [c] }); }
    D.$('r-groups').innerHTML = groups.length ? groups.map((g, i) => `<h2 class="sec">${esc(g.date)} <span class="muted small">· ${esc(D.ago(g.date))} · ${D.n(rows.filter(c => c.added === g.date).length)} cameras</span></h2><div data-g="${i}"></div>`).join('')
      + (rows.length > limit ? `<div class="more-row"><button class="btn btn-sm" id="r-more">Show more</button></div>` : '')
      : '<div class="empty"><p>No cameras added in this window match. Try a longer window.</p></div>';
    groups.forEach((g, i) => D.cameraTable(D.$('r-groups').querySelector(`[data-g="${i}"]`), g.rows, { cols: ['cmp', 'brand', 'model', 'type', 'mp', 'nv', 'cfg'], step: 25 }));
    const more = D.$('r-more'); if (more) more.onclick = () => { limit += 200; draw(); };
    D.setParams({ show: pill === 'All' ? null : pill, days: days === '30' ? null : days, q });
  };
  D.$('r-pills').onclick = e => { const p = e.target.closest('[data-p]'); if (p) { pill = p.dataset.p; limit = 200; draw(); } };
  D.$('r-days').onchange = () => { days = D.$('r-days').value; limit = 200; draw(); };
  D.$('r-q').addEventListener('input', debounce(() => { limit = 200; draw(); }, 150));
  draw();
});

/* ══ Collections (#/collections, #/collections/<slug>) ═════════ */
const COLLECTIONS = [
  { slug: 'ndaa-compliant', title: 'NDAA-compliant IP cameras', match: c => c.ndaa_compliant === true && D.isIp(c), finder: { feature: 'NDAA Compliant', video: 'IP' },
    intro: ['US NDAA Section 889 bars federal agencies and their contractors from buying video surveillance equipment from certain named manufacturers and their affiliates.',
      'A camera is listed here only when its record says it is compliant, based on the maker\'s own statement. Many records carry no NDAA statement, so absence from this list does not mean non-compliance. Confirm model and firmware with the maker before a regulated purchase.'] },
  { slug: 'analog-coax', title: 'Analog and HD-over-coax cameras', match: D.isCoax, finder: { video: 'Analog (coax)' },
    intro: ['These cameras send video over coaxial cable (HD-TVI, HDCVI, AHD or CVBS) instead of a network, so they have no IP address or RTSP stream of their own.',
      'Connect one to a DVR or HD-over-coax encoder that supports one of its formats, then take the RTSP stream from that device for Frigate, Home Assistant or Blue Iris.'] },
  { slug: '4k-poe', title: '4K PoE IP cameras', match: c => c.megapixels >= 8 && (c.power_source || []).includes('poe'), finder: null,
    intro: ['IP cameras of 8 MP and above that take power over the network cable from a PoE switch or NVR.',
      'More pixels mean more bitrate and storage, and on a small sensor can hurt low-light performance, so compare sensor size and minimum illumination too. The bandwidth calculator estimates the storage cost.'] },
  { slug: 'ptz-autotracking', title: 'PTZ cameras with autotracking', match: c => !!(c.ptz && c.ptz.autotracking === true), finder: { feature: 'PTZ Autotracking' },
    intro: ['PTZ cameras whose record states autotracking: the camera follows a moving subject by itself.',
      'Software autotracking (for example in Frigate) needs ONVIF PTZ control with reliable position reporting, which on-camera tracking does not guarantee. Check the ONVIF PTZ and Frigate details on each camera page.'] },
  { slug: 'solar-powered', title: 'Solar-powered cameras', match: c => (c.power_source || []).includes('solar'), finder: { feature: 'Solar' },
    intro: ['Cameras that can run from solar power, usually with a battery, for places without mains power or cabling.',
      'Check how each one connects and whether it offers RTSP or ONVIF: many solar models only work through the maker\'s app.'] },
];
D.COLLECTIONS = COLLECTIONS;
D.route('collections', /^\/collections$/, el => {
  D.setTitle('Collections');
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Collections']])}
    <h1 class="page-title">Collections</h1>
    <p class="page-sub">Curated slices of the dataset, each with a short explanation.</p>
    <div class="grid grid-3">${COLLECTIONS.map(col => `<a class="tile" href="#/collections/${col.slug}"><div class="t-name">${esc(col.title)}</div><div class="t-meta">${D.n(count(D.cams, col.match))} cameras</div><p class="small muted" style="margin-top:6px">${esc(col.intro[0])}</p></a>`).join('')}</div>`;
}, { nav: 'collections' });
D.route('collection', /^\/collections\/([^/]+)$/, (el, [slug]) => {
  const col = COLLECTIONS.find(c => c.slug === slug);
  if (!col) { el.innerHTML = `<div class="empty"><h2>Collection not found</h2><p><a href="#/collections">All collections</a></p></div>`; return; }
  D.setTitle(col.title);
  // Brand-balanced order, current models first, so one big brand doesn't fill the top.
  const cams = D.cams.filter(col.match);
  const byB = new Map();
  for (const c of cams.slice().sort((a, b) => Number(a.status === 'discontinued') - Number(b.status === 'discontinued'))) { if (!byB.has(c.brand)) byB.set(c.brand, []); byB.get(c.brand).push(c); }
  const queues = [...byB.values()].sort((a, b) => b.length - a.length);
  const ordered = [];
  for (let i = 0; ordered.length < cams.length; i++) { const row = queues.filter(q => i < q.length).map(q => q[i]); if (!row.length) break; ordered.push(...row); }
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Collections', '#/collections'], [col.title]])}
    <h1 class="page-title">${esc(col.title)}</h1>
    <p class="page-sub">${D.n(cams.length)} cameras from ${D.n(byB.size)} brands.</p>
    <div class="lead">${col.intro.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    ${col.finder ? `<p style="margin-bottom:12px"><a class="btn btn-sm" href="${D.href('/', col.finder)}">Narrow this list in the finder →</a></p>` : ''}
    <div id="col-table"></div>`;
  D.cameraTable(D.$('col-table'), ordered, { cols: ['cmp', 'brand', 'model', 'type', 'mp', 'nv', 'ip', 'power', 'cfg'] });
}, { nav: 'collections' });

/* ══ Compare (#/compare?ids=a,b) ═══════════════════════════════ */
const CMP_ROWS = [
  ['Brand', c => c.brand], ['Type', c => D.typeWord(c.type)], ['Status', c => c.status],
  ['Resolution', c => D.resText(c)], ['Megapixels', c => c.megapixels || null], ['Sensor', c => c.sensor], ['SoC / chipset', c => c.soc],
  ['Lens', c => c.lens ? [D.mm(c.lens.focal_length_mm), c.lens.aperture, c.lens.varifocal === true ? 'varifocal' : null].filter(Boolean).join(' · ') : null],
  ['Field of view', c => D.fovText(c.field_of_view_deg)], ['Night vision', c => D.nightText(c.night_vision)],
  ['PTZ autotracking', c => D.yesNo(c.ptz && c.ptz.autotracking)], ['ONVIF PTZ', c => D.yesNo(c.ptz && c.ptz.onvif_ptz)],
  ['Codecs', c => D.list(c.video && c.video.codecs)], ['Max fps', c => c.video && c.video.max_fps],
  ['Streams', c => ((c.video && c.video.streams) || []).filter(Boolean).map(s => [s.name, s.resolution, D.isNum(s.fps) ? s.fps + 'fps' : null, s.codec].filter(Boolean).join(' ')).join('; ')],
  ['Connectivity', c => D.list(c.connectivity, D.connLabel)], ['Power source', c => D.list(c.power_source, D.powerLabel)],
  ['Power input', c => c.power && c.power.method], ['Consumption', c => c.power && c.power.consumption_w != null ? D.withUnitEnd(c.power.consumption_w, 'W') : null],
  ['Protocols', c => D.list(c.protocols)],
  ['Onboard storage', c => c.storage ? (c.storage.onboard === true ? (D.isNum(c.storage.max_microsd_gb) ? `microSD ≤ ${c.storage.max_microsd_gb} GB` : 'Yes') : D.yesNo(c.storage.onboard)) : null],
  ['Works with an NVR', c => D.yesNo(c.storage && c.storage.nvr_compatible)],
  ['Two-way audio', c => D.yesNo(c.audio && c.audio.two_way)],
  ['IP rating', c => c.ip_rating], ['IK rating', c => c.ik_rating], ['Environment', c => D.envText(c.environment)],
  ['Operating temp.', c => c.operating_temp_c != null ? D.withUnitEnd(c.operating_temp_c, '°C') : null],
  ['Dimensions', c => c.dimensions_mm != null && typeof c.dimensions_mm !== 'object' ? D.withUnitEnd(c.dimensions_mm, 'mm') : null],
  ['Weight', c => D.isNum(c.weight_g) ? c.weight_g + ' g' : null],
  ['NDAA compliant', c => D.yesNo(c.ndaa_compliant)], ['Cloud dependency', c => c.cloud_dependency],
  ['Released', c => c.release_year], ['Frigate', c => c.configs && c.configs.frigate ? (c.configs.frigate.verified === true ? 'Verified config' : 'Config') : null],
  ['Home Assistant', c => c.configs && c.configs.home_assistant ? (c.configs.home_assistant.integration || 'Yes') : null],
  ['Blue Iris', c => c.configs && c.configs.blue_iris ? (c.configs.blue_iris.profile || 'Yes') : null],
  ['Added', c => c.added], ['Last verified', c => c.last_verified],
];
D.route('compare', /^\/compare$/, (el, _m, params) => {
  D.setTitle('Compare cameras');
  let ids = (params.get('ids') || '').split(',').map(s => s.trim()).filter(id => D.byId.has(id));
  if (!params.get('ids') && D.compare.length) ids = D.compare.filter(id => D.byId.has(id));
  ids = [...new Set(ids)].slice(0, D.MAX_COMPARE);
  let onlyDiff = params.get('diff') === '1';
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Compare']])}
    <h1 class="page-title">Compare cameras</h1>
    <p class="page-sub">Up to ${D.MAX_COMPARE} cameras side by side. Rows where the values differ are highlighted.</p>
    <div class="row-flex" style="margin-bottom:12px; position:relative">
      <input class="input" type="search" id="cmp-q" placeholder="Add a camera: type a brand or model…" style="max-width:360px" autocomplete="off" aria-label="Add a camera">
      <label class="check"><input type="checkbox" id="cmp-diff"> Only show differences</label>
      <span class="spacer"></span><button class="btn btn-sm" id="cmp-share" type="button">Copy link</button>
    </div>
    <div id="cmp-sugg"></div>
    <div id="cmp-out"></div>`;
  D.$('cmp-diff').checked = onlyDiff;
  const sync = () => {
    D.compare = ids.slice(); D.saveCompare();
    D.setParams({ ids: ids.join(','), diff: onlyDiff ? 1 : null });
  };
  const draw = () => {
    const cams = ids.map(id => D.byId.get(id));
    if (!cams.length) { D.$('cmp-out').innerHTML = '<div class="empty"><h2>Nothing to compare yet</h2><p>Add cameras with the search above, or tick cameras in the finder.</p></div>'; return; }
    const rows = CMP_ROWS.map(([label, fn]) => {
      const vals = cams.map(c => { const v = fn(c); return v == null || v === '' ? null : String(v); });
      if (vals.every(v => v == null)) return '';
      const diff = cams.length > 1 && new Set(vals.map(v => v == null ? '∅' : v.toLowerCase())).size > 1;
      if (onlyDiff && !diff) return '';
      return `<tr class="${diff ? 'diff' : ''}"><th scope="row">${esc(label)}</th>${vals.map(v => `<td class="wrap">${v == null ? '<span class="dim">—</span>' : esc(v)}</td>`).join('')}</tr>`;
    }).join('');
    D.$('cmp-out').innerHTML = `<div class="dt-wrap"><table class="dt compare-table"><thead><tr><th>Spec</th>${cams.map(c => `<th style="min-width:180px"><a href="${D.camHref(c)}">${esc(D.camName(c))}</a><br><button class="btn btn-sm" type="button" data-rm="${esc(c.id)}" style="margin-top:4px">Remove</button></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  D.$('cmp-out').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { ids = ids.filter(x => x !== b.dataset.rm); sync(); draw(); } };
  D.$('cmp-diff').onchange = () => { onlyDiff = D.$('cmp-diff').checked; sync(); draw(); };
  D.$('cmp-share').onclick = async () => { const ok = await D.copyText(location.href); D.flash(ok ? 'Link copied' : 'Copy failed'); };
  const sugg = D.$('cmp-sugg');
  D.$('cmp-q').addEventListener('input', debounce(() => {
    const q = D.$('cmp-q').value.trim().toLowerCase();
    if (q.length < 2) { sugg.innerHTML = ''; return; }
    const hits = [];
    for (const c of D.cams) { if (!ids.includes(c.id) && D.textMatch(c._hay, c._hayc, q)) { hits.push(c); if (hits.length >= 8) break; } }
    sugg.innerHTML = hits.length ? `<div class="card" style="margin-bottom:12px; padding:8px 12px">${hits.map(c => `<div class="row-flex" style="padding:3px 0"><button class="btn btn-sm" type="button" data-add="${esc(c.id)}" ${ids.length >= D.MAX_COMPARE ? 'disabled' : ''}>+ Add</button> <span>${esc(D.camName(c))}</span> <span class="muted small">${esc([D.typeWord(c.type), c.megapixels ? c.megapixels + ' MP' : null].filter(Boolean).join(' · '))}</span></div>`).join('')}${ids.length >= D.MAX_COMPARE ? '<p class="muted small">Remove a camera to add another.</p>' : ''}</div>` : '<p class="muted small" style="margin-bottom:12px">No match.</p>';
  }, 150));
  sugg.onclick = e => { const b = e.target.closest('[data-add]'); if (b && ids.length < D.MAX_COMPARE) { ids.push(b.dataset.add); sync(); draw(); sugg.innerHTML = ''; D.$('cmp-q').value = ''; } };
  sync(); draw();
});

/* ══ RTSP guide (#/rtsp, #/rtsp/<brand_id>) ════════════════════ */
/** Fallback when rtsp-patterns.json is missing: distinct URL shapes from camera records, per brand. */
const derivedPatterns = brandName => {
  const m = new Map();
  for (const c of D.byBrand.get(brandName) || []) {
    const f = c.configs && c.configs.frigate;
    for (const [kind, u] of [['main', f && f.rtsp_url_template], ['sub', f && f.best_substream]]) {
      if (!u) continue;
      const key = kind + ' ' + u;
      const e = m.get(key) || { kind, url: u, n: 0, example: c };
      e.n++; m.set(key, e);
    }
  }
  return [...m.values()].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'main' ? -1 : 1) || b.n - a.n);
};
const brandsWithPatterns = () => [...D.byBrand.keys()].filter(b => derivedPatterns(b).length);
D.route('rtsp', /^\/rtsp$/, async (el, _m, params) => {
  await D.loadRtsp();
  D.setTitle('RTSP URLs by brand');
  const camCount = new Map();
  for (const b of D.byBrand.keys()) { const id = D.guideIdFor(b); camCount.set(id, (camCount.get(id) || 0) + D.byBrand.get(b).length); }
  if (!D.rtsp) {
    const list = brandsWithPatterns().sort();
    el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['RTSP URLs']])}<h1 class="page-title">RTSP URLs by brand</h1>
      <div class="notice">rtsp-patterns.json was not found next to this page, so these patterns come from the camera records' own RTSP templates. Run <code>npm run build</code> to add the verified brand guide.</div>
      <div class="grid grid-tiles">${list.map(b => `<a class="tile" href="#/rtsp/${esc(D.slug(b))}"><div class="t-name">${esc(b)}</div><div class="t-meta">${derivedPatterns(b).length} URL pattern(s)</div></a>`).join('')}</div>`;
    return;
  }
  const meta = D.rtsp._meta || {};
  let pill = ['verified', 'unverified'].includes(params.get('status')) ? params.get('status') : 'all';
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['RTSP URLs']])}
    <h1 class="page-title">RTSP URLs by brand</h1>
    <p class="page-sub">${D.n(D.rtsp.brands.length)} brands${meta.totals ? `, ${D.n(meta.totals.verified)} verified against the maker's documentation, ${D.n(meta.totals.templates)} URL templates` : ''}${meta.generated ? ` · generated ${esc(meta.generated)}` : ''}.</p>
    <div class="row-flex" style="margin-bottom:12px">
      <input class="input" type="search" id="rt-q" placeholder="Filter brands…" style="max-width:300px" value="${esc(params.get('q') || '')}" aria-label="Filter brands">
      <div class="pills" id="rt-pills"><button class="pill" data-p="all">All</button><button class="pill" data-p="verified">Verified</button><button class="pill" data-p="unverified">No official docs</button></div>
    </div>
    <div id="rt-table"></div>`;
  const draw = () => {
    const q = D.$('rt-q').value.trim().toLowerCase();
    D.$('rt-pills').querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.p === pill));
    const list = D.rtsp.brands.filter(b => (pill === 'all' || b.status === pill) && (!q || String(b.brand).toLowerCase().includes(q) || String(b.brand_id).includes(q)));
    D.$('rt-table').innerHTML = `<div class="dt-wrap"><table class="dt"><thead><tr><th>Brand</th><th>Status</th><th>Port</th><th>Main stream path</th><th>Cameras</th></tr></thead><tbody>${list.map(b => {
      const ex = D.bestTemplate(b.templates || [], 'main') || (b.templates || [])[0];
      return `<tr><td><a href="#/rtsp/${esc(b.brand_id)}">${esc(b.brand)}</a></td><td>${b.status === 'verified' ? badge('Verified', 'badge-ok') : badge('No official docs', 'badge-warn')}</td><td>${esc(b.default_port != null ? b.default_port : '—')}</td><td class="mono small">${ex ? esc(ex.path) : '<span class="dim">—</span>'}</td><td>${camCount.get(b.brand_id) ? D.n(camCount.get(b.brand_id)) : '<span class="dim">—</span>'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
    D.setParams({ q, status: pill === 'all' ? null : pill });
  };
  D.$('rt-q').addEventListener('input', draw);
  D.$('rt-pills').onclick = e => { const p = e.target.closest('[data-p]'); if (p) { pill = p.dataset.p; draw(); } };
  draw();
});
D.route('rtsp-brand', /^\/rtsp\/([^/]+)$/, async (el, [id]) => {
  await D.loadRtsp();
  const g = D.rtsp ? D.rtsp.brands.find(b => b.brand_id === id) : null;
  const camBrand = [...D.byBrand.keys()].find(b => D.guideIdFor(b) === id || D.slug(b) === id) || null;
  const derived = camBrand ? derivedPatterns(camBrand) : [];
  const title = (g && g.brand) || camBrand;
  if (!title) { el.innerHTML = `<div class="empty"><h2>No RTSP data for “${esc(id)}”</h2><p><a href="#/rtsp">All brands</a></p></div>`; return; }
  D.setTitle(title + ' RTSP URL');
  const templates = (g && g.templates) || [];
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['RTSP URLs', '#/rtsp'], [title]])}
    <h1 class="page-title">${esc(title)} RTSP URL</h1>
    <div class="badges">${g ? (g.status === 'verified' ? badge('Verified against official docs', 'badge-ok') : badge('No official RTSP documentation found', 'badge-warn')) : badge('From camera records', 'badge-plain')}
      ${g && g.default_port != null ? badge('Default port ' + g.default_port, 'badge-plain') : ''}${g && g.verified_on ? badge('Checked ' + g.verified_on, 'badge-plain') : ''}
      ${camBrand ? `<a class="badge badge-info" href="${D.brandHref(camBrand)}">${D.n(D.byBrand.get(camBrand).length)} ${esc(camBrand)} cameras</a>` : ''}</div>
    ${templates.length ? `<h2 class="sec">Stream paths</h2><div class="dt-wrap"><table class="dt"><thead><tr><th>Stream</th><th>Path</th><th>Port</th><th>Codec</th><th></th></tr></thead><tbody>
      ${templates.map(t => `<tr><td>${esc(t.stream || '—')}</td><td class="mono wrap">${esc(t.path)}</td><td>${esc(D.templatePort(t, g) != null ? D.templatePort(t, g) : '—')}</td><td>${esc(t.codec || '—')}</td><td>${t.verified === false ? badge('Not confirmed', 'badge-warn') : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${g && g.notes ? `<div class="card" style="margin-top:14px"><h2 class="card-title">Notes</h2><p>${linkify(g.notes)}</p></div>` : ''}
    ${templates.length ? `<h2 class="sec">URL builder</h2><div class="card">
      <div class="fields">
        <label class="field"><span>Stream</span><select id="rb-t">${templates.map((t, i) => `<option value="${i}">${esc(t.stream || 'stream ' + (i + 1))} — ${esc(t.path)}</option>`).join('')}</select></label>
        <label class="field"><span>IP address / host</span><input id="rb-ip" placeholder="192.168.1.100" autocomplete="off" value="${esc(D.creds.ip)}"></label>
        <label class="field"><span>Port</span><input id="rb-port" type="number" min="1" max="65535" placeholder="${esc(g.default_port != null ? g.default_port : '')}"></label>
        <label class="field"><span>Username</span><input id="rb-user" placeholder="admin" autocomplete="off" value="${esc(D.creds.user)}"></label>
        <label class="field"><span>Password</span><input id="rb-pass" type="password" placeholder="password" autocomplete="off" value="${esc(D.creds.pass)}"></label>
        <label class="field"><span>Channel</span><input id="rb-ch" type="number" min="1" max="256" value="1"></label>
      </div>
      <p class="muted small" style="margin-top:8px">Nothing you type leaves this page. <span id="rb-hint"></span></p>
      <div id="rb-url"></div>
      <div class="tabs" id="rb-tabs" role="tablist">${['URL', 'VLC', 'Frigate', 'go2rtc', 'Home Assistant'].map((t, i) => `<button class="tab${i === 2 ? ' active' : ''}" role="tab" data-tab="${t}">${t}</button>`).join('')}</div>
      <div id="rb-snip"></div></div>` : ''}
    ${templates.length ? `<h2 class="sec">Sources</h2><div class="card">${templates.map(t => t.source ? `<p class="small"><strong>${esc(t.stream || '')}</strong>: ${linkify(t.source)}</p>` : '').join('') || '<p class="muted">No source recorded.</p>'}</div>` : ''}
    ${derived.length ? `<h2 class="sec">URL templates in ${esc(camBrand)} camera records</h2><p class="muted small" style="margin-bottom:8px">Distinct RTSP templates recorded on individual camera pages, with how many cameras use each.</p>
      <div class="dt-wrap"><table class="dt"><thead><tr><th>Stream</th><th>Template</th><th>Cameras</th><th>Example</th></tr></thead><tbody>${derived.slice(0, 30).map(p => `<tr><td>${p.kind}</td><td class="mono wrap">${esc(p.url)}</td><td>${D.n(p.n)}</td><td><a href="${D.camHref(p.example)}">${esc(p.example.model)}</a></td></tr>`).join('')}</tbody></table></div>` : ''}
    ${!templates.length && !derived.length ? '<p class="muted" style="margin-top:12px">No stream path is recorded for this brand.</p>' : ''}`;
  if (!templates.length) return;
  let tab = 'Frigate';
  const draw = () => {
    const t = templates[+D.$('rb-t').value] || templates[0];
    const port = parseInt(D.$('rb-port').value, 10);
    const o = { ip: D.$('rb-ip').value.trim() || '192.168.1.100', user: D.$('rb-user').value.trim() || 'admin', pass: D.$('rb-pass').value || 'password', channel: D.$('rb-ch').value, port: port > 0 ? port : null };
    const url = D.guideUrl(t.path, D.templatePort(t, g), o);
    const sub = D.bestTemplate(templates.filter(x => x !== t), 'sub');
    const subUrl = D.streamKind(t.stream) === 'main' && sub ? D.guideUrl(sub.path, D.templatePort(sub, g), o) : null;
    const name = (D.slug(g.brand_id).replace(/-/g, '_') || 'camera') + '_1';
    const hints = [];
    if (/<N>|\{channel\}|\{NN\}|\[CHANNEL\]/.test(t.path)) hints.push('This path carries a channel number (NVR channel or camera stream index).');
    if (D.rtspHasToken(t.path)) hints.push('Replace YOUR_TOKEN with the per-camera token from the maker\'s app.');
    if (/<[^<>N]+>|\[[A-Za-z_]+\]/.test(t.path.replace(/\[CHANNEL\]/g, ''))) hints.push('Replace the remaining <…> placeholders by hand.');
    D.$('rb-hint').textContent = hints.join(' ');
    D.$('rb-url').innerHTML = D.code(url);
    const snip = {
      'URL': url + (subUrl ? '\n' + subUrl : ''),
      'VLC': `# VLC: Media → Open Network Stream, or from a shell:\nvlc "${url}"`,
      'Frigate': ['# Frigate NVR config — go2rtc restream', 'go2rtc:', '  streams:', `    ${name}:`, `      - ${url}`, ...(subUrl ? [`    ${name}_sub:`, `      - ${subUrl}`] : []), 'cameras:', `  ${name}:`, '    ffmpeg:', '      inputs:', `        - path: rtsp://127.0.0.1:8554/${name}`, '          input_args: preset-rtsp-restream', `          roles: [${subUrl ? 'record' : 'detect, record'}]`, ...(subUrl ? [`        - path: rtsp://127.0.0.1:8554/${name}_sub`, '          input_args: preset-rtsp-restream', '          roles: [detect]'] : [])].join('\n'),
      'go2rtc': ['streams:', `  ${name}:`, `    - ${url}`, ...(subUrl ? [`  ${name}_sub:`, `    - ${subUrl}`] : [])].join('\n'),
      'Home Assistant': `# Settings → Devices & services → Add integration → Generic Camera\n# Stream source URL:\n${url}`,
    }[tab];
    D.$('rb-snip').innerHTML = D.code(snip, { yaml: tab === 'Frigate' || tab === 'go2rtc' });
  };
  ['rb-t', 'rb-ip', 'rb-port', 'rb-user', 'rb-pass', 'rb-ch'].forEach(i => D.$(i).addEventListener('input', () => {
    if (i === 'rb-ip') D.creds.ip = D.$(i).value.trim();
    if (i === 'rb-user') D.creds.user = D.$(i).value.trim();
    if (i === 'rb-pass') D.creds.pass = D.$(i).value;
    draw();
  }));
  D.$('rb-tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab; D.$('rb-tabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b)); draw(); };
  draw();
}, { nav: 'rtsp' });

/* ══ Frigate configs (#/frigate) + multi-camera generator ══════ */
D.route('frigate', /^\/frigate$/, async (el, _m, params) => {
  await D.loadRtsp();
  D.setTitle('Frigate configs');
  const withCfg = D.cams.filter(c => c.configs && c.configs.frigate);
  const verified = withCfg.filter(c => c.configs.frigate.verified === true);
  let pill = ['Verified', 'Generated'].includes(params.get('show')) ? params.get('show') : 'All';
  const picks = []; // { cam, name, creds }
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Frigate configs']])}
    <h1 class="page-title">Frigate configs</h1>
    <p class="page-sub">${D.n(withCfg.length)} cameras carry a Frigate config; ${D.n(verified.length)} were tested by the community and are shown exactly as tested.</p>
    <h2 class="sec">Build a config for your cameras</h2>
    <div class="card">
      <p class="muted small" style="margin-bottom:8px">Add cameras, give each a name and its address/login, and copy one Frigate config with every camera in it (go2rtc restream layout; verified configs keep their tested layout). Nothing leaves this page.</p>
      <div style="position:relative"><input class="input" type="search" id="fg-q" placeholder="Add a camera: brand or model…" autocomplete="off" aria-label="Add a camera to the config" style="max-width:420px"></div>
      <div id="fg-sugg" style="margin-top:6px"></div>
      <div id="fg-picks" style="margin-top:10px"></div>
      <label class="check" style="margin-top:8px"><input type="checkbox" id="fg-rec"> Turn recording on (<code>record: enabled: true</code>)</label>
      <div id="fg-out" style="margin-top:8px"></div>
    </div>
    <h2 class="sec">Cameras with a Frigate config</h2>
    <div class="row-flex" style="margin-bottom:10px">
      <div class="pills" id="fg-pills">${[['All', withCfg.length], ['Verified', verified.length], ['Generated', withCfg.length - verified.length]].map(([p, n]) => `<button class="pill" data-p="${p}">${p}<span class="n">${D.n(n)}</span></button>`).join('')}</div>
      <input class="input" type="search" id="fg-list-q" placeholder="Search brand or model…" style="max-width:280px" value="${esc(params.get('q') || '')}" aria-label="Search">
    </div>
    <div id="fg-table"></div>`;
  const table = D.cameraTable(D.$('fg-table'), [], { cols: ['cmp', 'brand', 'model', 'type', 'mp', 'cfg', 'added'] });
  const drawList = () => {
    const q = D.$('fg-list-q').value.trim().toLowerCase();
    D.$('fg-pills').querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.p === pill));
    const rows = withCfg.filter(c => (pill === 'All' || (pill === 'Verified') === (c.configs.frigate.verified === true)) && D.textMatch(c._hay, c._hayc, q))
      .sort((a, b) => Number(b.configs.frigate.verified === true) - Number(a.configs.frigate.verified === true) || a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
    table.set(rows);
    D.setParams({ show: pill === 'All' ? null : pill, q });
  };
  D.$('fg-pills').onclick = e => { const p = e.target.closest('[data-p]'); if (p) { pill = p.dataset.p; drawList(); } };
  D.$('fg-list-q').addEventListener('input', debounce(drawList, 120));
  drawList();

  const drawOut = () => {
    D.$('fg-picks').innerHTML = picks.length ? `<div class="dt-wrap"><table class="dt"><thead><tr><th>Camera</th><th>Name in Frigate</th><th>IP / host</th><th>User</th><th>Password</th><th></th></tr></thead><tbody>${picks.map((p, i) => `<tr>
      <td class="wrap"><a href="${D.camHref(p.cam)}">${esc(D.camName(p.cam))}</a>${D.frigateSettings(p.cam).brandDefault ? '<br><span class="muted small">brand-guide URL</span>' : ''}${D.frigateSettings(p.cam).verified ? '<br>' + badge('verified', 'badge-ok') : ''}</td>
      <td><input class="input" data-i="${i}" data-k="name" value="${esc(p.name)}" aria-label="Camera name"></td>
      <td><input class="input" data-i="${i}" data-k="ip" value="${esc(p.creds.ip)}" placeholder="{ip}" aria-label="IP address"></td>
      <td><input class="input" data-i="${i}" data-k="user" value="${esc(p.creds.user)}" placeholder="{user}" aria-label="User"></td>
      <td><input class="input" type="password" data-i="${i}" data-k="pass" value="${esc(p.creds.pass)}" placeholder="{pass}" aria-label="Password"></td>
      <td><button class="btn btn-sm" type="button" data-rm="${i}">Remove</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted small">No camera added yet.</p>';
    drawYaml();
  };
  const drawYaml = () => {
    if (!picks.length) { D.$('fg-out').innerHTML = ''; return; }
    let doc = D.frigateDoc(picks.map(p => ({ cam: p.cam, name: p.name, creds: p.creds })), '# Frigate NVR config — generated by the offline CCTV database viewer');
    if (doc && D.$('fg-rec').checked) doc = doc.replace('\ncameras:', '\nrecord:\n  enabled: true\ncameras:');
    D.$('fg-out').innerHTML = doc ? D.code(doc, { yaml: true }) + '<p class="muted small">Check every URL against your camera; generated paths come from the dataset, not from your device.</p>' : '';
  };
  const usedName = n => picks.some(p => p.name === n);
  D.$('fg-picks').addEventListener('input', e => {
    const inp = e.target.closest('[data-i]'); if (!inp) return;
    const p = picks[+inp.dataset.i];
    if (inp.dataset.k === 'name') p.name = inp.value.toLowerCase().replace(/[^a-z0-9_-]+/g, '_') || 'camera';
    else p.creds[inp.dataset.k] = inp.dataset.k === 'pass' ? inp.value : inp.value.trim();
    drawYaml();
  });
  D.$('fg-picks').addEventListener('change', e => { const inp = e.target.closest('[data-k="name"]'); if (inp) inp.value = picks[+inp.dataset.i].name; });
  D.$('fg-picks').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { picks.splice(+b.dataset.rm, 1); drawOut(); } });
  D.$('fg-rec').onchange = drawYaml;
  const sugg = D.$('fg-sugg');
  D.$('fg-q').addEventListener('input', debounce(() => {
    const q = D.$('fg-q').value.trim().toLowerCase();
    if (q.length < 2) { sugg.innerHTML = ''; return; }
    const hits = [];
    for (const c of D.cams) { if (D.textMatch(c._hay, c._hayc, q) && D.frigateSettings(c)) { hits.push(c); if (hits.length >= 8) break; } }
    sugg.innerHTML = hits.length ? hits.map(c => `<div class="row-flex" style="padding:2px 0"><button class="btn btn-sm" type="button" data-add="${esc(c.id)}">+ Add</button> ${esc(D.camName(c))} ${c.configs && c.configs.frigate && c.configs.frigate.verified === true ? badge('verified', 'badge-ok') : ''}</div>`).join('') : '<p class="muted small">No camera with a usable stream path matches.</p>';
  }, 150));
  sugg.onclick = e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const cam = D.byId.get(b.dataset.add);
    let name = D.frigateName(cam), k = 2;
    while (usedName(name)) name = D.frigateName(cam) + '_' + k++;
    picks.push({ cam, name, creds: { ip: '', user: D.creds.user || '', pass: '' } });
    sugg.innerHTML = ''; D.$('fg-q').value = '';
    drawOut();
  };
  const pre = (params.get('add') || '').split(',').map(id => D.byId.get(id)).filter(c => c && D.frigateSettings(c));
  for (const cam of pre) picks.push({ cam, name: D.frigateName(cam), creds: { ip: '', user: '', pass: '' } });
  drawOut();
});

/* ══ Bandwidth calculator (#/bandwidth) ════════════════════════ */
// Rule-of-thumb bits per pixel at medium activity (≈4 Mbps for 1080p25 H.264).
const BPP = { 'H.265': 0.045, 'H.264': 0.08, 'MJPEG': 0.6 };
const ACTIVITY = { Low: 0.5, Medium: 1, High: 2 };
const PRESETS = [['1080p (2 MP)', 1920, 1080], ['2K (4 MP)', 2560, 1440], ['5 MP', 2960, 1665], ['4K (8 MP)', 3840, 2160], ['12 MP', 4000, 3000]];
const fmtMbps = x => `${x.toFixed(x >= 100 ? 0 : 1)} Mbps`;
const fmtStorage = gb => gb >= 1000 ? `${(gb / 1000).toFixed(gb >= 10000 ? 0 : 1)} TB` : `${gb.toFixed(gb >= 100 ? 0 : 1)} GB`;
D.estimateMbps = (w, h, fps, codec, activity) => (w * h * fps * BPP[codec] * ACTIVITY[activity]) / 1e6;
const gbPerDay = (mbps, hours) => (mbps * 3600 * hours) / 8000;
/** Recorders (not DVR-only, not closed-list hubs) that fit the setup; unknown specs are listed, not assumed. */
D.matchRecorders = (nvrs, need) => {
  const out = [];
  for (const r of nvrs) {
    if (r.kind === 'dvr' || D.recClosed(r)) continue;
    const ip = (r.channels && r.channels.ip) || 0;
    if (ip < need.cameras) continue;
    if (!need.includeDiscontinued && r.status === 'discontinued') continue;
    if (need.ndaa && r.ndaa_compliant !== true) continue;
    const unknown = [];
    const mbps = r.bandwidth && D.isNum(r.bandwidth.incoming_mbps) ? r.bandwidth.incoming_mbps : null;
    if (mbps != null) { if (mbps < need.totalMbps) continue; } else unknown.push('bandwidth');
    const mp = r.video && D.isNum(r.video.max_camera_mp) ? r.video.max_camera_mp : null;
    if (mp != null) { if (mp + 0.05 < need.cameraMp) continue; } else unknown.push('max resolution');
    const st = r.storage || {};
    const tb = D.isNum(st.bays) && D.isNum(st.max_capacity_per_bay_tb) ? st.bays * st.max_capacity_per_bay_tb : null;
    if (tb != null) { if (tb * 1000 < need.storageGb) continue; } else unknown.push('storage');
    if (need.poe && ((r.poe && r.poe.ports) || 0) < need.cameras) continue;
    out.push({ r, ip, mbps, tb, unknown });
  }
  return out.sort((a, b) => a.unknown.length - b.unknown.length || a.ip - b.ip || (a.mbps == null ? Infinity : a.mbps) - (b.mbps == null ? Infinity : b.mbps) || String(a.r.brand).localeCompare(b.r.brand));
};
D.route('bandwidth', /^\/bandwidth$/, (el, _m, params) => {
  D.setTitle('Bandwidth & storage calculator');
  const num = (k, d, lo, hi) => { const v = Number(params.get(k)); return isFinite(v) && v >= lo && v <= hi ? v : d; };
  const s = { w: num('w', 2560, 1, 20000), h: num('h', 1440, 1, 20000), fps: num('fps', 25, 1, 240), codec: BPP[params.get('codec')] ? params.get('codec') : 'H.265',
    activity: ACTIVITY[params.get('activity')] ? params.get('activity') : 'Medium', cams: num('cams', 4, 1, 1000), hours: num('hours', 24, 1, 24), days: num('days', 30, 1, 3650) };
  const camLabel = (params.get('camera') || '').slice(0, 120);
  const rec = params.get('rec') || '';
  const field = (id, label, inner) => `<label class="field"><span>${label}</span>${inner}</label>`;
  const numIn = (id, v, lo, hi) => `<input id="${id}" type="number" inputmode="numeric" min="${lo}" max="${hi}" value="${v}">`;
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Bandwidth calculator']])}
    <h1 class="page-title">Bandwidth & storage calculator</h1>
    <p class="page-sub">Rule-of-thumb bitrate and storage estimates for planning. Real bitrates depend on the scene and camera settings.</p>
    <div class="card">
      <div style="margin-bottom:12px"><input class="input" type="search" id="bw-cam" placeholder="Prefill from a camera in the dataset…" autocomplete="off" style="max-width:420px" aria-label="Prefill from a camera"><div id="bw-sugg"></div></div>
      <p id="bw-using" class="small" style="margin-bottom:10px">${camLabel ? `Using the main stream of <strong>${esc(camLabel)}</strong>.` : ''}</p>
      <div class="fields">
        ${field('bw-res', 'Resolution', `<select id="bw-res">${PRESETS.map(([l]) => `<option>${l}</option>`).join('')}<option value="custom">Custom…</option></select>`)}
        ${field('bw-w', 'Width (px)', numIn('bw-w', s.w, 1, 20000))}
        ${field('bw-h', 'Height (px)', numIn('bw-h', s.h, 1, 20000))}
        ${field('bw-fps', 'Frames per second', numIn('bw-fps', s.fps, 1, 240))}
        ${field('bw-codec', 'Codec', `<select id="bw-codec">${Object.keys(BPP).map(c => `<option>${c}</option>`).join('')}</select>`)}
        ${field('bw-act', 'Scene activity', `<select id="bw-act">${Object.keys(ACTIVITY).map(a => `<option>${a}</option>`).join('')}</select>`)}
        ${field('bw-cams', 'Cameras', numIn('bw-cams', s.cams, 1, 1000))}
        ${field('bw-hours', 'Recording hours / day', numIn('bw-hours', s.hours, 1, 24))}
        ${field('bw-days', 'Retention (days)', numIn('bw-days', s.days, 1, 3650))}
      </div>
      <div class="kpis" id="bw-out" style="margin-top:16px" aria-live="polite"></div>
      <p class="muted small">Estimates only. For motion-only recording, lower the hours to the time you expect to record each day. Enhanced codecs (H.265+, Ultra265…) count as their base codec.</p>
    </div>
    <h2 class="sec">Recorders that fit</h2>
    <div class="card">
      <div class="row-flex" style="margin-bottom:8px">
        <label class="check"><input type="checkbox" id="bw-poe"> PoE port for every camera</label>
        <label class="check"><input type="checkbox" id="bw-ndaa"> NDAA compliant</label>
        <label class="check"><input type="checkbox" id="bw-disc"> Include discontinued</label>
        <label class="check"><input type="checkbox" id="bw-conf"> Only fully confirmed</label>
      </div>
      <div id="bw-pin"></div>
      <div id="bw-recs"><p class="muted">Loading recorders…</p></div>
      <p class="muted small" style="margin-top:8px">Matched on IP channels, incoming bandwidth, maximum camera resolution and total drive capacity from each maker's datasheet. "Not stated" means the datasheet doesn't give it, so it wasn't checked.</p>
    </div>`;
  D.$('bw-codec').value = s.codec; D.$('bw-act').value = s.activity;
  const syncPreset = () => { const p = PRESETS.find(([, w, h]) => w === s.w && h === s.h); D.$('bw-res').value = p ? p[0] : 'custom'; };
  syncPreset();
  let shown = 12;
  const read = () => {
    const clamp = (id, lo, hi, d) => { const v = Number(D.$(id).value); return D.$(id).value.trim() !== '' && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
    s.w = clamp('bw-w', 1, 20000, s.w); s.h = clamp('bw-h', 1, 20000, s.h); s.fps = clamp('bw-fps', 1, 240, s.fps);
    s.codec = D.$('bw-codec').value; s.activity = D.$('bw-act').value;
    s.cams = Math.round(clamp('bw-cams', 1, 1000, s.cams)); s.hours = clamp('bw-hours', 1, 24, s.hours); s.days = Math.round(clamp('bw-days', 1, 3650, s.days));
  };
  const calc = () => {
    const per = D.estimateMbps(s.w, s.h, s.fps, s.codec, s.activity);
    const perDay = gbPerDay(per, s.hours) * s.cams;
    return { per, total: per * s.cams, perDay, retained: perDay * s.days };
  };
  const drawRecs = () => {
    if (!D.nvrs) return;
    const r = calc();
    const need = { cameras: s.cams, totalMbps: r.total, storageGb: r.retained, cameraMp: Math.max(1, Math.round((s.w * s.h) / 1e6)), poe: D.$('bw-poe').checked, ndaa: D.$('bw-ndaa').checked, includeDiscontinued: D.$('bw-disc').checked };
    let m = D.matchRecorders(D.nvrs, need);
    if (D.$('bw-conf').checked) m = m.filter(x => !x.unknown.length);
    D.$('bw-recs').innerHTML = m.length ? `<p class="small" style="margin-bottom:6px">${D.n(m.length)} recorder${m.length === 1 ? '' : 's'} fit${m.length === 1 ? 's' : ''} ${s.cams} camera${s.cams === 1 ? '' : 's'} at ${fmtMbps(r.total)} with ${fmtStorage(r.retained)} of storage.</p>
      <div class="dt-wrap"><table class="dt"><thead><tr><th>Recorder</th><th>Kind</th><th>IP ch</th><th>Incoming</th><th>Max storage</th><th>Max camera</th><th>PoE ports</th><th>Not stated</th></tr></thead><tbody>
      ${m.slice(0, shown).map(x => `<tr><td><a href="${D.nvrHref(x.r)}">${esc(x.r.brand)} ${esc(x.r.model)}</a></td><td>${esc(D.KIND_LABEL[x.r.kind] || x.r.kind || '')}</td><td>${x.ip}</td><td>${x.mbps != null ? x.mbps + ' Mbps' : '—'}</td><td>${x.tb != null ? x.tb + ' TB' : '—'}</td><td>${x.r.video && D.isNum(x.r.video.max_camera_mp) ? x.r.video.max_camera_mp + ' MP' : '—'}</td><td>${x.r.poe && D.isNum(x.r.poe.ports) ? x.r.poe.ports : '—'}</td><td class="muted">${esc(x.unknown.join(', ') || '—')}</td></tr>`).join('')}
      </tbody></table>${m.length > shown ? `<div class="more-row"><button class="btn btn-sm" type="button" id="bw-more">Show more</button></div>` : ''}</div>`
      : '<p class="muted">No recorder in the dataset fits this setup. Try fewer cameras, a lower bitrate or shorter retention.</p>';
    const more = D.$('bw-more'); if (more) more.onclick = () => { shown += 24; drawRecs(); };
    const pinned = rec && D.nvrById.get(rec);
    D.$('bw-pin').innerHTML = pinned ? fitVerdict(pinned, need) : '';
  };
  const draw = () => {
    const r = calc();
    D.$('bw-out').innerHTML = [['Per camera', fmtMbps(r.per)], ['All cameras', fmtMbps(r.total)], ['Storage per day', fmtStorage(r.perDay)], [`Storage for ${s.days} days`, fmtStorage(r.retained)]]
      .map(([l, v]) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div></div>`).join('');
    D.setParams({ w: s.w, h: s.h, fps: s.fps, codec: s.codec, activity: s.activity === 'Medium' ? null : s.activity, cams: s.cams === 4 ? null : s.cams, hours: s.hours === 24 ? null : s.hours, days: s.days === 30 ? null : s.days, camera: camLabel || null, rec: rec || null });
    shown = 12; drawRecs();
  };
  el.querySelectorAll('.fields input, .fields select').forEach(i => i.addEventListener('input', () => {
    if (i.id === 'bw-res') { const p = PRESETS.find(([l]) => l === i.value); if (p) { D.$('bw-w').value = p[1]; D.$('bw-h').value = p[2]; } }
    read(); if (i.id !== 'bw-res') syncPreset(); draw();
  }));
  el.querySelectorAll('.fields input').forEach(i => i.addEventListener('blur', () => { read(); D.$('bw-w').value = s.w; D.$('bw-h').value = s.h; D.$('bw-fps').value = s.fps; D.$('bw-cams').value = s.cams; D.$('bw-hours').value = s.hours; D.$('bw-days').value = s.days; }));
  ['bw-poe', 'bw-ndaa', 'bw-disc', 'bw-conf'].forEach(id => D.$(id).addEventListener('change', () => { shown = 12; drawRecs(); }));
  const sugg = D.$('bw-sugg');
  D.$('bw-cam').addEventListener('input', debounce(() => {
    const q = D.$('bw-cam').value.trim().toLowerCase();
    if (q.length < 2) { sugg.innerHTML = ''; return; }
    const hits = [];
    for (const c of D.cams) { if (D.textMatch(c._hay, c._hayc, q) && D.cameraStream(c)) { hits.push(c); if (hits.length >= 8) break; } }
    sugg.innerHTML = hits.length ? hits.map(c => { const st = D.cameraStream(c); return `<div class="row-flex" style="padding:2px 0"><button class="btn btn-sm" type="button" data-use="${esc(c.id)}">Use</button> ${esc(D.camName(c))} <span class="muted small">${st.width}×${st.height} @ ${st.fps} fps ${esc(st.codec)}</span></div>`; }).join('') : '<p class="muted small">No camera with a stated resolution, frame rate and codec matches.</p>';
  }, 150));
  sugg.onclick = e => {
    const b = e.target.closest('[data-use]'); if (!b) return;
    const c = D.byId.get(b.dataset.use), st = D.cameraStream(c);
    location.hash = D.href('/bandwidth', { w: st.width, h: st.height, fps: st.fps, codec: st.codec, camera: D.camName(c), cams: s.cams, hours: s.hours, days: s.days, rec: rec || null });
  };
  draw();
  D.loadNvrs().then(() => { if (D.current && D.current.name === 'bandwidth') drawRecs(); })
    .catch(e => { D.$('bw-recs').innerHTML = `<p class="muted">nvrs.json could not be loaded (${esc(e.message)}).</p>`; });
});
/** Verdict for one recorder (linked from a recorder page with ?rec=). */
function fitVerdict(r, need) {
  const checks = [];
  const add = (label, status, detail) => checks.push({ label, status, detail });
  const ip = (r.channels && r.channels.ip) || 0;
  if (D.recClosed(r)) add('Cameras', 'fail', 'This recorder only takes the cameras its maker lists.');
  else add('IP channels', ip >= need.cameras ? 'pass' : 'fail', `${ip} IP channel${ip === 1 ? '' : 's'} for ${need.cameras} camera${need.cameras === 1 ? '' : 's'}`);
  const mbps = r.bandwidth && D.isNum(r.bandwidth.incoming_mbps) ? r.bandwidth.incoming_mbps : null;
  add('Incoming bandwidth', mbps == null ? 'unknown' : mbps >= need.totalMbps ? 'pass' : 'fail', mbps == null ? 'not stated' : `${mbps} Mbps for ${fmtMbps(need.totalMbps)}`);
  const mp = r.video && D.isNum(r.video.max_camera_mp) ? r.video.max_camera_mp : null;
  add('Camera resolution', mp == null ? 'unknown' : mp + 0.05 >= need.cameraMp ? 'pass' : 'fail', mp == null ? 'not stated' : `up to ${mp} MP for ${need.cameraMp} MP`);
  const st = r.storage || {};
  const tb = D.isNum(st.bays) && D.isNum(st.max_capacity_per_bay_tb) ? st.bays * st.max_capacity_per_bay_tb : null;
  add('Storage', tb == null ? 'unknown' : tb * 1000 >= need.storageGb ? 'pass' : 'fail', tb == null ? 'not stated' : `${tb} TB for ${fmtStorage(need.storageGb)}`);
  if (need.poe) { const p = (r.poe && r.poe.ports) || 0; add('PoE ports', p >= need.cameras ? 'pass' : 'fail', `${p} port${p === 1 ? '' : 's'}`); }
  const fail = checks.some(c => c.status === 'fail'), unk = checks.some(c => c.status === 'unknown');
  const tone = fail ? 'var(--red)' : unk ? 'var(--orange)' : 'var(--green)';
  const mark = { pass: ['✓', 'var(--green)'], fail: ['✗', 'var(--red)'], unknown: ['?', 'var(--text-muted)'] };
  return `<div class="card" style="border-left:4px solid ${tone}; margin-bottom:12px"><div class="muted small">Will this setup fit</div>
    <div style="font-weight:700;font-size:15px"><a href="${D.nvrHref(r)}">${esc(r.brand)} ${esc(r.model)}</a>?</div>
    <p style="color:${tone};font-weight:600;margin:4px 0">${fail ? 'No — at least one stated limit is exceeded.' : unk ? 'Probably — but some limits aren\'t stated.' : 'Yes, within every stated limit.'}</p>
    <ul style="list-style:none">${checks.map(c => `<li class="small"><span style="color:${mark[c.status][1]};font-weight:700">${mark[c.status][0]}</span> <strong>${esc(c.label)}</strong>: ${esc(c.detail)}</li>`).join('')}</ul></div>`;
}
})();
