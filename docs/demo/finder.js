/* Camera finder (#/): search, facets, sort, pagination, quick-look drawer, export. */
'use strict';
(() => {
const { $, esc } = D;
const PAGE_SIZE = 25;
let filtered = [];
let sortKey = 'brand', sortDir = 'asc', page = 0;
let built = false, lastQs = null;

/* ── Columns ───────────────────────────────────────────────────── */
const COLS = [
  { key: '_check', label: '', width: '36px', check: true },
  { key: 'brand', label: 'Brand', width: '130px' },
  { key: 'model', label: 'Model', width: '170px', mono: true },
  { key: 'type', label: 'Type', width: '100px' },
  { key: 'megapixels', label: 'MP', width: '70px' },
  { key: 'sensor', label: 'Sensor', width: '92px' },
  { key: 'connectivity', label: 'Connect', width: '110px' },
  { key: 'power_source', label: 'Power', width: '110px' },
  { key: 'night_vision', label: 'Night', width: '85px' },
  { key: 'ip_rating', label: 'IP', width: '70px' },
  { key: 'ik_rating', label: 'IK', width: '70px' },
  { key: 'two_way', label: '2-Way', width: '65px' },
];
const nvBadgeClass = nv => ({ ir: 'badge-ir', color: 'badge-color', hybrid: 'badge-hybrid', none: 'badge-none' }[nv] || 'badge-ir');
const ipBadgeClass = ip => !ip ? 'badge-ip-other' : ip.includes('67') ? 'badge-ip67' : ip.includes('66') ? 'badge-ip66' : 'badge-ip-other';
const ikBadgeClass = ik => !ik ? 'badge-ik-none' : ik === 'IK11' ? 'badge-ik11' : ik === 'IK10' ? 'badge-ik10' : 'badge-ik-other';
const connBadgeClass = c => ({ wifi: 'badge-wifi', ethernet: 'badge-ethernet', '4g': 'badge-4g-conn', coax: 'badge-coax' }[c] || 'badge-ip-other');
const powerBadgeClass = p => ({ poe: 'badge-poe', dc: 'badge-dc', usb: 'badge-usb', battery: 'badge-battery', solar: 'badge-solar', 'ac-mains': 'badge-mains' }[p] || 'badge-ip-other');
const mpClass = mp => mp >= 8 ? 'mp-4k' : mp >= 3 ? 'mp-mid' : 'mp-low';
const dash = '<span class="dim">—</span>';

function renderCell(c, col) {
  switch (col.key) {
    case '_check': return `<td class="check-cell"><input type="checkbox" class="row-check" data-id="${esc(c.id)}" ${D.compare.includes(c.id) ? 'checked' : ''} aria-label="Pick for compare" /></td>`;
    case 'brand': return `<td class="brand-cell">${esc(c.brand)}</td>`;
    case 'model': return `<td class="model-cell"><a href="${D.camHref(c)}" data-page>${esc(c.model)}</a>${c.configs ? '<span class="badge badge-cfg">CFG</span>' : ''}</td>`;
    case 'type': return `<td>${c.type ? `<span class="badge badge-type">${esc(c.type)}</span>` : dash}</td>`;
    case 'megapixels': return `<td class="${mpClass(c.megapixels)}" style="text-align:right;padding-right:20px">${c.megapixels ? esc(c.megapixels) + ' MP' : '—'}</td>`;
    case 'sensor': return `<td class="sensor-cell" title="${esc(c.sensor || '')}">${c.sensor ? esc(c.sensor_format || c.sensor) : dash}</td>`;
    case 'connectivity': return `<td><div class="conn-badges">${(c.connectivity || []).map(x => `<span class="badge ${connBadgeClass(x)}">${esc(D.connLabel(x))}</span>`).join('') || dash}</div></td>`;
    case 'power_source': return `<td><div class="conn-badges">${(c.power_source || []).map(p => `<span class="badge ${powerBadgeClass(p)}">${esc(D.powerLabel(p))}</span>`).join('') || dash}</div></td>`;
    case 'night_vision': return `<td>${c.nv_type !== 'unknown' ? `<span class="badge ${nvBadgeClass(c.nv_type)}">${esc(c.nv_type)}</span>` : dash}</td>`;
    case 'ip_rating': return `<td>${c.ip_rating ? `<span class="badge ${ipBadgeClass(c.ip_rating)}">${esc(c.ip_rating)}</span>` : dash}</td>`;
    case 'ik_rating': return `<td>${c.ik_rating ? `<span class="badge ${ikBadgeClass(c.ik_rating)}">${esc(c.ik_rating)}</span>` : dash}</td>`;
    case 'two_way': return `<td class="${c.two_way ? '' : 'dim'}">${c.two_way ? '✓' : '—'}</td>`;
    default: return '<td></td>';
  }
}
function sortVal(c, key) {
  switch (key) {
    case 'megapixels': return c.megapixels || 0;
    case 'sensor': return D.sensorFormatSize(c.sensor_format) || 0;
    case 'two_way': return c.two_way ? 1 : 0;
    case 'night_vision': return c.nv_type || '';
    case 'connectivity': case 'power_source': return (c[key] || []).join(',');
    default: return String(c[key] == null ? '' : c[key]).toLowerCase();
  }
}
function applySort() {
  const m = sortDir === 'asc' ? 1 : -1;
  filtered.sort((a, b) => {
    const x = sortVal(a, sortKey), y = sortVal(b, sortKey);
    return (typeof x === 'number' ? x - y : x.localeCompare(y)) * m;
  });
}

/* ── Facet definitions ─────────────────────────────────────────── */
const IP_BUCKETS = ['IP68+', 'IP67', 'IP66', 'IP65', 'IP64', 'IP55'];
const ipBucket = r => {
  if (!r) return null;
  if (/IP6[89]/.test(r)) return 'IP68+';
  for (const b of ['IP67', 'IP66', 'IP65', 'IP64']) if (r.includes(b)) return b;
  return /IP5[5-9]/.test(r) ? 'IP55' : null;
};
const FEATURES = {
  'PoE': c => (c.power_source || []).includes('poe'),
  'WiFi': c => (c.connectivity || []).includes('wifi'),
  'ONVIF': c => (c.protocols || []).includes('onvif'),
  'RTSP': c => (c.protocols || []).includes('rtsp'),
  'Two Way Audio': c => c.two_way,
  'SD Card Slot': c => !!(c.storage && c.storage.onboard),
  'Vandal-rated': c => /^IK(0[89]|1[01])$/.test(c.ik_rating || ''),
  'H.265': c => ((c.video && c.video.codecs) || []).some(x => /H\.?265/i.test(String(x))),
  'Color Night Vision': c => c.nv_type === 'color' || c.nv_type === 'hybrid',
  'No Subscription': c => (c.features || []).some(x => String(x).toLowerCase().includes('no subscription')),
  'Battery': c => (c.power_source || []).includes('battery'),
  'Solar': c => (c.power_source || []).includes('solar'),
  'Has Substream': c => (c.substream_count || 0) > 0,
  'NDAA Compliant': c => c.ndaa_compliant === true,
  'Local (No Cloud)': c => c.cloud_dependency === 'local',
  'PTZ Autotracking': c => !!(c.ptz && c.ptz.autotracking === true),
  'Community Notes': c => (c.community_notes || []).length > 0,
};
const INTEGRATIONS = {
  'Frigate': c => !!(c.configs && c.configs.frigate),
  'Home Assistant': c => !!(c.configs && c.configs.home_assistant),
  'Blue Iris': c => !!(c.configs && c.configs.blue_iris),
  'Frigate Verified': c => !!(c.configs && c.configs.frigate && c.configs.frigate.verified === true),
  'Autotracking': c => !!(c.configs && c.configs.frigate && c.configs.frigate.autotracking === true),
};
const VIDEO = { 'IP': D.isIp, 'Analog (coax)': D.isCoax };

/* ── Multi-select dropdown ─────────────────────────────────────── */
const ms = {}; // id → Set
// Every open/close goes through here so aria-expanded never gets out of step.
function setDropdownOpen(wrap, on) {
  wrap.classList.toggle('open', on);
  wrap.querySelector('.ms-trigger').setAttribute('aria-expanded', String(on));
}
function closeDropdowns(except) {
  document.querySelectorAll('.ms-wrap.open').forEach(w => { if (w !== except) setDropdownOpen(w, false); });
}
function createMultiSelect(id, options, labelFn) {
  const wrap = $(id);
  const placeholder = wrap.dataset.placeholder;
  const state = new Set();
  ms[id] = state;
  wrap.innerHTML = `<div class="ms-trigger" tabindex="0" role="button" aria-haspopup="true" aria-expanded="false" aria-controls="${id}-list"><span class="ms-text">${esc(placeholder)}</span><span class="ms-arrow">▾</span></div>
    <div class="ms-dropdown" id="${id}-list">${options.length > 8 ? '<input type="text" class="ms-search" placeholder="Search..." aria-label="Filter options" />' : ''}
      <div class="ms-options">${options.map(([val, count]) => `<label class="ms-option"><input type="checkbox" value="${esc(val)}" /><span class="ms-label">${esc(labelFn ? labelFn(val) : val)}</span><span class="ms-opt-count">${D.n(count)}</span></label>`).join('')}</div>
    </div>`;
  const trigger = wrap.querySelector('.ms-trigger');
  const search = wrap.querySelector('.ms-search');
  const open = () => {
    closeDropdowns(wrap);
    setDropdownOpen(wrap, !wrap.classList.contains('open'));
    if (wrap.classList.contains('open') && search) { search.value = ''; filterOpts(''); search.focus(); }
  };
  trigger.addEventListener('click', e => { e.stopPropagation(); open(); });
  trigger.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  const filterOpts = q => wrap.querySelectorAll('.ms-option').forEach(o => o.classList.toggle('hidden', !!q && !o.textContent.toLowerCase().includes(q.toLowerCase())));
  if (search) { search.addEventListener('input', () => filterOpts(search.value)); search.addEventListener('click', e => e.stopPropagation()); }
  wrap.querySelectorAll('.ms-option input').forEach(cb => {
    cb.addEventListener('change', () => { if (cb.checked) state.add(cb.value); else state.delete(cb.value); updateTrigger(id); applyFilters(); });
    cb.addEventListener('click', e => e.stopPropagation());
  });
  wrap.addEventListener('click', e => e.stopPropagation());
  wrap.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !wrap.classList.contains('open')) return;
    e.stopPropagation(); // the page's Escape handler would blur the focused field
    setDropdownOpen(wrap, false);
    trigger.focus();
  });
  // Tabbing out closes the list. relatedTarget is null for clicks on plain text inside it.
  wrap.addEventListener('focusout', e => { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) setDropdownOpen(wrap, false); });
  wrap._label = labelFn;
}
function updateTrigger(id) {
  const wrap = $(id), state = ms[id];
  const text = wrap.querySelector('.ms-text');
  const old = wrap.querySelector('.ms-count');
  if (old) old.remove();
  wrap.querySelectorAll('.ms-option input').forEach(cb => { cb.checked = state.has(cb.value); });
  if (!state.size) { text.textContent = wrap.dataset.placeholder; return; }
  const lab = wrap._label || (x => x);
  text.textContent = [...state].slice(0, 2).map(lab).join(', ') + (state.size > 2 ? '…' : '');
  const b = document.createElement('span'); b.className = 'ms-count'; b.textContent = state.size;
  wrap.querySelector('.ms-trigger').insertBefore(b, wrap.querySelector('.ms-arrow'));
}
document.addEventListener('click', () => closeDropdowns());

/* ── URL state (#/?q=…&brand=a,b&page=2) ───────────────────────── */
const SELECTS = ['nv', 'res', 'market'];
function stateParams() {
  const p = {};
  const q = $('search').value.trim();
  if (q) p.q = q;
  for (const [id, s] of Object.entries(ms)) if (s.size) p[id.replace('ms-', '')] = [...s].join(',');
  for (const k of SELECTS) if ($('filter-' + k).value) p[k] = $('filter-' + k).value;
  if ($('filter-frigate').checked) p.frigate = 1;
  if ($('filter-current').checked) p.current = 1;
  if (sortKey !== 'brand' || sortDir !== 'asc') p.sort = sortKey + '-' + sortDir;
  if (page > 0) p.page = page + 1;
  return p;
}
function pushState() {
  D.setParams(stateParams());
  lastQs = D.parseHash().params.toString();
}
function restoreState(params) {
  $('search').value = params.get('q') || '';
  for (const id of Object.keys(ms)) {
    ms[id].clear();
    const v = params.get(id.replace('ms-', ''));
    if (v) v.split(',').forEach(x => ms[id].add(x));
    updateTrigger(id);
  }
  for (const k of SELECTS) {
    const sel = $('filter-' + k), v = params.get(k) || '';
    sel.value = [...sel.options].some(o => o.value === v) ? v : '';
  }
  $('filter-frigate').checked = params.get('frigate') === '1';
  $('filter-current').checked = params.get('current') === '1';
  const [sk, sd] = (params.get('sort') || '').split('-');
  if (COLS.some(c => c.key === sk && !c.check)) { sortKey = sk; sortDir = sd === 'desc' ? 'desc' : 'asc'; } else { sortKey = 'brand'; sortDir = 'asc'; }
  return Math.max(0, (parseInt(params.get('page'), 10) || 1) - 1);
}

/* ── Filtering ─────────────────────────────────────────────────── */
let searchTimer;
function applyFilters(keepPage) {
  clearTimeout(searchTimer);
  const q = $('search').value.trim().toLowerCase();
  const get = id => ms[id] || new Set();
  const brands = get('ms-brand'), types = get('ms-type'), powers = get('ms-power'), sensors = get('ms-sensor'),
    fmts = get('ms-sensorfmt'), envs = get('ms-env'), ips = get('ms-ip'), integ = [...get('ms-integration')],
    feats = [...get('ms-feature')], video = [...get('ms-video')];
  const nv = $('filter-nv').value, res = $('filter-res').value, market = $('filter-market').value;
  const frigate = $('filter-frigate').checked, current = $('filter-current').checked;
  filtered = D.cams.filter(c => {
    if (brands.size && !brands.has(c.brand)) return false;
    if (types.size && !types.has(c.type)) return false;
    if (nv && c.nv_type !== nv) return false;
    if (powers.size && !(c.power_source || []).some(p => powers.has(p))) return false;
    if (market && !(c.markets || []).includes(market)) return false;
    if (frigate && !(c.configs && c.configs.frigate)) return false;
    if (current && c.status === 'discontinued') return false;
    if (sensors.size && !sensors.has(c.sensor_tier || '')) return false;
    if (fmts.size && !fmts.has(c.sensor_format || '')) return false;
    if (envs.size && !(c.environment || []).some(e => envs.has(e))) return false;
    if (ips.size && !ips.has(ipBucket(c.ip_rating) || '')) return false;
    if (integ.length && !integ.every(l => INTEGRATIONS[l] && INTEGRATIONS[l](c))) return false;
    if (feats.length && !feats.every(l => FEATURES[l] && FEATURES[l](c))) return false;
    if (video.length && !video.some(l => VIDEO[l] && VIDEO[l](c))) return false;
    if (res) {
      const mp = c.megapixels;
      if (res === '12+' && mp < 12) return false;
      if (res === '8' && !(mp >= 8 && mp < 12)) return false;
      if (res === '4' && !(mp >= 3 && mp < 8)) return false;
      if (res === '2' && !(mp >= 1 && mp < 3)) return false;
    }
    return !q || D.textMatch(c._hay, c._hayc, q);
  });
  applySort();
  if (!keepPage) page = 0;
  page = Math.min(page, Math.max(0, Math.ceil(filtered.length / PAGE_SIZE) - 1));
  renderHead(); renderRows(); renderPagination(); renderChips(); pushState();
}

/* ── Chips ─────────────────────────────────────────────────────── */
const MS_LABELS = { 'ms-brand': 'Brand', 'ms-type': 'Type', 'ms-power': 'Power', 'ms-sensor': 'Sensor', 'ms-sensorfmt': 'Format', 'ms-env': 'Env', 'ms-ip': 'IP', 'ms-integration': 'Integration', 'ms-feature': 'Feature', 'ms-video': 'Video' };
const RES_LABELS = { '12+': '12MP+', '8': '4K (8MP)', '4': '4-5MP', '2': '1080p (2MP)' };
function activeChips() {
  const chips = [];
  for (const [id, s] of Object.entries(ms)) for (const v of s) chips.push({ id, label: MS_LABELS[id], val: ($(id)._label || (x => x))(v), raw: v });
  if ($('filter-nv').value) chips.push({ id: 'filter-nv', label: 'Night', val: $('filter-nv').value });
  if ($('filter-res').value) chips.push({ id: 'filter-res', label: 'Res', val: RES_LABELS[$('filter-res').value] });
  if ($('filter-market').value) chips.push({ id: 'filter-market', label: 'Market', val: $('filter-market').value });
  if ($('filter-frigate').checked) chips.push({ id: 'filter-frigate', label: 'Frigate', val: 'compatible' });
  if ($('filter-current').checked) chips.push({ id: 'filter-current', label: 'Status', val: 'hide discontinued' });
  if ($('search').value.trim()) chips.push({ id: 'search', label: 'Search', val: $('search').value.trim() });
  return chips;
}
const chipHtml = (c, i) => `<span class="chip">${esc(c.label)}: ${esc(c.val)} <span class="chip-close" role="button" tabindex="0" aria-label="Remove filter" data-idx="${i}">✕</span></span>`;
function removeChip(c) {
  if (!c) return;
  if (ms[c.id]) { ms[c.id].delete(c.raw); updateTrigger(c.id); }
  else if (c.id === 'filter-frigate' || c.id === 'filter-current') $(c.id).checked = false;
  else $(c.id).value = '';
  applyFilters();
}
function renderChips() {
  const chips = activeChips();
  $('filter-chips').innerHTML = chips.map(chipHtml).join('')
    + (chips.length > 1 ? '<button class="btn btn-sm btn-reset" type="button" data-clear-all>Clear all</button>' : '');
  $('filter-chips').onclick = e => {
    if (e.target.closest('[data-clear-all]')) { resetAll(); return; }
    const x = e.target.closest('.chip-close');
    if (x) removeChip(chips[+x.dataset.idx]);
  };
}
function resetAll() {
  $('search').value = '';
  SELECTS.forEach(k => { $('filter-' + k).value = ''; });
  Object.keys(ms).forEach(id => { ms[id].clear(); updateTrigger(id); });
  $('filter-frigate').checked = false; $('filter-current').checked = false;
  applyFilters();
}

/* ── Table ─────────────────────────────────────────────────────── */
function renderHead() {
  $('thead-row').innerHTML = COLS.map(col => {
    if (col.check) return `<th style="width:${col.width}"></th>`;
    const on = sortKey === col.key;
    return `<th data-key="${col.key}" class="${on ? 'sorted' : ''}" style="width:${col.width}" scope="col" aria-sort="${on ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}"><button type="button" class="th-sort">${col.label}<em class="sort-arrow" aria-hidden="true">${on ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}</em></button></th>`;
  }).join('');
}
function renderEmpty() {
  const chips = activeChips();
  return `<tr class="empty-row"><td colspan="${COLS.length}" class="empty"><div class="empty-inner">
    <h3>No cameras found</h3>
    <p>Try adjusting your search or filters.</p>
    ${chips.length ? `<div class="empty-chips">${chips.map(chipHtml).join('')}</div>
      <div class="empty-actions"><button class="btn btn-primary" type="button" data-reset-filters>Reset filters</button></div>` : ''}
  </div></td></tr>`;
}
function renderRows() {
  const slice = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  $('tbody').innerHTML = slice.length
    ? slice.map(c => `<tr data-id="${esc(c.id)}" class="${D.compare.includes(c.id) ? 'selected' : ''}">${COLS.map(col => renderCell(c, col)).join('')}</tr>`).join('')
    : renderEmpty();
  updateCompareBtn();
}
function updateCompareBtn() {
  const b = $('compare-btn');
  b.textContent = `Compare (${D.compare.length})`;
  b.disabled = D.compare.length < 2;
}
function renderPagination() {
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = total ? page * PAGE_SIZE + 1 : 0, end = Math.min((page + 1) * PAGE_SIZE, total);
  $('results-count').textContent = total === D.cams.length ? `${D.n(total)} cameras` : `${D.n(total)} of ${D.n(D.cams.length)} cameras`;
  let list;
  if (pages <= 7) list = Array.from({ length: pages }, (_, i) => i);
  else {
    list = [0];
    const lo = Math.max(1, page - 2), hi = Math.min(pages - 2, page + 2);
    if (lo > 1) list.push('…');
    for (let i = lo; i <= hi; i++) list.push(i);
    if (hi < pages - 2) list.push('…');
    list.push(pages - 1);
  }
  $('pagination').innerHTML = `<span class="page-info">${D.n(start)}–${D.n(end)} of ${D.n(total)}</span>
    <div class="page-btns">
      <button class="page-btn" data-page="${page - 1}" ${page === 0 ? 'disabled' : ''}>‹ Prev</button>
      ${list.map(p => p === '…' ? '<span style="color:var(--text-dim);padding:0 4px">…</span>' : `<button class="page-btn ${p === page ? 'active' : ''}" data-page="${p}">${p + 1}</button>`).join('')}
      <button class="page-btn" data-page="${page + 1}" ${page >= pages - 1 ? 'disabled' : ''}>Next ›</button>
    </div>`;
}
function goPage(p) {
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  if (p < 0 || p >= pages) return;
  page = p; renderRows(); renderPagination(); pushState();
  $('table-scroll').scrollTop = 0;
}

/* ── Stats + facet options ─────────────────────────────────────── */
function renderStats() {
  const cams = D.cams;
  const count = fn => cams.reduce((n, c) => n + (fn(c) ? 1 : 0), 0);
  $('stats').innerHTML = [
    `<div class="stat"><strong>${D.n(cams.length)}</strong> cameras</div>`,
    `<a class="stat clickable" href="#/brands"><strong>${D.n(D.byBrand.size)}</strong> brands</a>`,
    `<div class="stat"><strong>${D.n(count(c => c.megapixels >= 8))}</strong> 4K+</div>`,
    `<div class="stat"><strong>${D.n(count(FEATURES.WiFi))}</strong> WiFi</div>`,
    `<div class="stat"><strong>${D.n(count(FEATURES['No Subscription']))}</strong> no subscription</div>`,
    `<div class="stat clickable" id="stat-configs" title="Click to filter Frigate-compatible"><strong>${D.n(count(INTEGRATIONS.Frigate))}</strong> with Frigate configs</div>`,
    `<a class="stat clickable" href="#/recent"><strong>${D.n(count(c => { const t = Date.parse(c.added); return isFinite(t) && Date.now() - t < 30 * 86400000; }))}</strong> added in 30 days</a>`,
  ].join('');
  $('stat-configs').onclick = () => { $('filter-frigate').checked = !$('filter-frigate').checked; applyFilters(); };
}
function populateFilters() {
  const cams = D.cams;
  const counted = vals => { const m = new Map(); for (const v of vals) if (v) m.set(v, (m.get(v) || 0) + 1); return [...m].sort((a, b) => String(a[0]).localeCompare(String(b[0]))); };
  const countedFlat = arrs => counted(arrs.flatMap(a => Array.isArray(a) ? a : []));
  const byLabels = (defs) => Object.keys(defs).map(l => [l, cams.reduce((n, c) => n + (defs[l](c) ? 1 : 0), 0)]).filter(([, n]) => n > 0);
  createMultiSelect('ms-brand', counted(cams.map(c => c.brand)));
  createMultiSelect('ms-type', counted(cams.map(c => c.type)));
  createMultiSelect('ms-power', countedFlat(cams.map(c => c.power_source)), D.powerLabel);
  createMultiSelect('ms-sensor', D.SENSOR_TIERS.map(t => [t, cams.reduce((n, c) => n + (c.sensor_tier === t ? 1 : 0), 0)]).filter(([, n]) => n));
  createMultiSelect('ms-sensorfmt', counted(cams.map(c => c.sensor_format)).sort((a, b) => D.sensorFormatSize(b[0]) - D.sensorFormatSize(a[0])));
  createMultiSelect('ms-env', ['indoor', 'outdoor'].map(e => [e, cams.reduce((n, c) => n + ((c.environment || []).includes(e) ? 1 : 0), 0)]).filter(([, n]) => n), D.envLabel);
  createMultiSelect('ms-ip', IP_BUCKETS.map(b => [b, cams.reduce((n, c) => n + (ipBucket(c.ip_rating) === b ? 1 : 0), 0)]).filter(([, n]) => n));
  createMultiSelect('ms-integration', byLabels(INTEGRATIONS));
  createMultiSelect('ms-feature', byLabels(FEATURES));
  createMultiSelect('ms-video', byLabels(VIDEO));
  const fill = (id, vals) => { const sel = $(id); for (const [v, n] of vals) { const o = document.createElement('option'); o.value = v; o.textContent = `${v} (${D.n(n)})`; sel.appendChild(o); } };
  fill('filter-nv', counted(cams.map(c => c.nv_type)));
  fill('filter-market', countedFlat(cams.map(c => c.markets)));
}

/* ── Export ────────────────────────────────────────────────────── */
function exportCSV() {
  const headers = ['id', 'brand', 'model', 'type', 'megapixels', 'sensor', 'connectivity', 'power_source', 'night_vision', 'ip_rating', 'ik_rating', 'two_way_audio', 'status', 'added'];
  const rows = filtered.map(c => [c.id, c.brand, c.model, c.type, c.megapixels || '', c.sensor || '', (c.connectivity || []).join(';'), (c.power_source || []).join(';'),
    c.nv_type === 'unknown' ? '' : c.nv_type, c.ip_rating || '', c.ik_rating || '', c.two_way ? 'yes' : 'no', c.status || '', c.added || '']);
  D.download(D.csv(headers, rows), 'cameras-export.csv', 'text/csv');
}
const exportJSON = () => D.download(JSON.stringify(filtered.map(D.rawCamera), null, 2), 'cameras-export.json', 'application/json');

/* ── Build once ────────────────────────────────────────────────── */
function build() {
  renderStats();
  populateFilters();
  $('search').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      if (D.current && D.current.name === 'home') applyFilters();
    }, 150);
  });
  $('search').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) applyFilters();
  });
  SELECTS.forEach(k => $('filter-' + k).addEventListener('change', () => applyFilters()));
  $('filter-frigate').addEventListener('change', () => applyFilters());
  $('filter-current').addEventListener('change', () => applyFilters());
  $('reset-filters').addEventListener('click', resetAll);
  $('compare-btn').addEventListener('click', () => { location.hash = D.href('/compare', { ids: D.compare.join(',') }); });
  $('export-csv-btn').addEventListener('click', exportCSV);
  $('export-json-btn').addEventListener('click', exportJSON);
  $('thead-row').addEventListener('click', e => {
    const th = e.target.closest('th[data-key]');
    if (!th) return;
    if (sortKey === th.dataset.key) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    else { sortKey = th.dataset.key; sortDir = ['megapixels', 'sensor', 'two_way'].includes(sortKey) ? 'desc' : 'asc'; }
    const hadFocus = th.contains(document.activeElement);
    applySort(); page = 0; renderHead(); renderRows(); renderPagination(); pushState();
    // renderHead() replaces the header cells, so put focus back on the new button.
    if (hadFocus) $('thead-row').querySelector(`th[data-key="${th.dataset.key}"] .th-sort`).focus();
  });
  $('tbody').addEventListener('click', e => {
    if (e.target.closest('[data-reset-filters]')) { resetAll(); return; }
    const x = e.target.closest('.chip-close');
    if (x) { removeChip(activeChips()[+x.dataset.idx]); return; }
    const cb = e.target.closest('.row-check');
    if (cb) {
      e.stopPropagation();
      if (!D.toggleCompare(cb.dataset.id)) { cb.checked = false; D.flash('You can compare up to ' + D.MAX_COMPARE + ' cameras. Remove one first.'); return; }
      cb.closest('tr').classList.toggle('selected', cb.checked);
      updateCompareBtn();
      return;
    }
    if (e.target.closest('a')) return; // the model link opens the full page
    const tr = e.target.closest('tr[data-id]');
    const c = tr && D.byId.get(tr.dataset.id);
    if (c) D.openDrawer(c);
  });
  const onChipKey = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const x = e.target.closest('.chip-close');
    if (!x) return;
    e.preventDefault();
    removeChip(activeChips()[+x.dataset.idx]);
  };
  $('filter-chips').addEventListener('keydown', onChipKey);
  $('tbody').addEventListener('keydown', onChipKey);
  $('pagination').addEventListener('click', e => { const b = e.target.closest('[data-page]'); if (b && !b.disabled) goPage(+b.dataset.page); });
  document.addEventListener('compare-changed', () => { if (D.current && D.current.name === 'home') renderRows(); });
  document.addEventListener('keydown', e => {
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if (e.key === 'Escape') { D.closeDrawer(); if (typing) document.activeElement.blur(); }
    if (!D.current || D.current.name !== 'home' || typing) return;
    if (e.key === '/') { e.preventDefault(); $('search').focus(); }
    if (e.key === 'ArrowLeft') goPage(page - 1);
    if (e.key === 'ArrowRight') goPage(page + 1);
  });
  built = true;
}

D.route('home', /^\/$/, params => {
  D.setTitle('Camera finder');
  if (!built) build();
  const qs = params.toString();
  if (qs !== lastQs || $('search').value.trim() !== (params.get('q') || '')) {
    const p = restoreState(params);
    applyFilters();
    if (p) { page = Math.min(p, Math.max(0, Math.ceil(filtered.length / PAGE_SIZE) - 1)); renderRows(); renderPagination(); pushState(); }
  } else {
    renderRows();
  }
}, { nav: 'home' });
})();
