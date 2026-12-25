/* Recorders: finder (#/nvrs, #/nvrs/<brand>), recorder page (#/nvr/<id>), compare (#/nvrs/compare). */
'use strict';
(() => {
const { esc, kv, card, badge } = D;
const FOUR_K = /\b[48]K\b|3840|4096|7680|2160p?\b/i;
const num = x => D.isNum(x) ? x : null;
/** Flat view of a recorder for filtering/sorting. Only stated values; null when absent. */
const row = r => {
  if (r._row) return r._row;
  const ch = r.channels || {}, st = r.storage || {};
  const v = {
    ip: num(ch.ip), an: num(ch.analog), t: num(ch.total), poe: num(r.poe && r.poe.ports),
    bays: num(st.bays), tb: num(st.max_capacity_per_bay_tb), mp: num(r.video && r.video.max_camera_mp), mbps: num(r.bandwidth && r.bandwidth.incoming_mbps),
    f: r.analog_formats || [], on: (r.protocols || []).includes('onvif'), d: r.status === 'discontinued',
    rd: (st.raid || []).some(x => !/jbod/i.test(String(x))), k4: ((r.video && r.video.outputs) || []).some(o => FOUR_K.test(String(o))),
    hay: [r.brand, r.model, r.id, r.series, ...(r.aliases || [])].join(' ').toLowerCase(),
  };
  v.hayc = D.compact(v.hay);
  v.ch = v.t != null ? v.t : (v.ip || 0) + (v.an || 0);
  Object.defineProperty(r, '_row', { value: v, enumerable: false });
  return v;
};

/* ── Compare picks for recorders ─────────────────────────────────── */
let picks = (() => {
  try {
    const v = JSON.parse(localStorage.getItem('nvrcmp') || '[]');
    return Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string'))].slice(0, 4) : [];
  } catch (e) { return []; }
})();
const savePicks = () => { try { localStorage.setItem('nvrcmp', JSON.stringify(picks)); } catch (e) { /* blocked */ } };

/* ── Finder ──────────────────────────────────────────────────────── */
const COLS = [
  ['pick', ''], ['brand', 'Brand', r => r.brand.toLowerCase()], ['model', 'Model', r => r.model.toLowerCase()], ['kind', 'Kind', r => r.kind || ''],
  ['ch', 'Channels', r => row(r).ch, 1], ['poe', 'PoE', r => row(r).poe || 0, 1], ['hdd', 'Storage', r => (row(r).bays || 0) * (row(r).tb || 0), 1],
  ['mp', 'Max cam', r => row(r).mp || 0, 1], ['mbps', 'Incoming', r => row(r).mbps || 0, 1], ['flags', ''],
];
const chText = r => { const x = row(r); return [x.ip != null ? x.ip + ' IP' : null, x.an != null ? x.an + ' analog' : null, x.t != null && x.ip == null && x.an == null ? x.t + ' total' : null].filter(Boolean).join(' + ') || '—'; };
const cell = (r, k) => {
  const x = row(r);
  switch (k) {
    case 'pick': return `<td class="check-cell"><input type="checkbox" class="row-check" data-pick="${esc(r.id)}" ${picks.includes(r.id) ? 'checked' : ''} aria-label="Pick for compare"></td>`;
    case 'brand': return `<td class="brand-cell">${esc(r.brand)}</td>`;
    case 'model': return `<td class="model-cell"><a href="${D.nvrHref(r)}">${esc(r.model)}</a></td>`;
    case 'kind': return `<td>${badge(D.KIND_LABEL[r.kind] || r.kind || '—', 'badge-type')}</td>`;
    case 'ch': return `<td>${esc(chText(r))}</td>`;
    case 'poe': return `<td>${x.poe != null ? x.poe : '<span class="dim">—</span>'}</td>`;
    case 'hdd': return `<td>${x.bays != null ? x.bays + ' bay' + (x.bays === 1 ? '' : 's') + (x.tb != null ? ' × ' + x.tb + ' TB' : '') : '<span class="dim">—</span>'}</td>`;
    case 'mp': return `<td>${x.mp != null ? x.mp + ' MP' : '<span class="dim">—</span>'}</td>`;
    case 'mbps': return `<td>${x.mbps != null ? x.mbps + ' Mbps' : '<span class="dim">—</span>'}</td>`;
    case 'flags': return `<td>${[x.d ? badge('Discontinued', 'badge-bad') : '', r.ndaa_compliant === true ? badge('NDAA', 'badge-ok') : '', D.recClosed(r) ? badge('Closed list', 'badge-warn') : ''].join(' ')}</td>`;
  }
  return '<td></td>';
};
/** Camera-context rule (from a camera page link): same predicate as the camera page's counts. */
const accepts = (r, x) => {
  const cc = r.compatible_cameras || [];
  if (x.cam && cc.includes(x.cam)) return true;
  if (x.cam && x.rec.includes(r.id)) return true;
  if ((x.forBrand || x.cam) && cc.length) return false;
  if (x.cam && !x.forBrand && !x.format) return false;
  const v = row(r);
  if (x.format && !v.f.includes(x.format)) return false;
  if (x.forBrand && !((v.ip || 0) > 0 && (r.brand === x.forBrand || (x.forOnvif && v.on)))) return false;
  return true;
};
function finder(el, params, lockBrand) {
  const all = D.nvrs;
  const brands = [...new Set(all.map(r => r.brand))].sort((a, b) => a.localeCompare(b));
  const st = {
    q: params.get('q') || '', kind: ['nvr', 'dvr', 'hybrid'].includes(params.get('kind')) ? params.get('kind') : '',
    brand: lockBrand || (brands.includes(params.get('brand')) ? params.get('brand') : ''), ch: +params.get('ch') || 0,
    format: D.FORMAT_LABEL[params.get('format')] ? params.get('format') : '', poe: params.get('poe') === '1', ndaa: params.get('ndaa') === '1',
    current: params.get('current') === '1', onvif: params.get('onvif') === '1', mp: +params.get('mp') || 0, bays: +params.get('bays') || 0,
    mbps: +params.get('mbps') || 0, raid: params.get('raid') === '1', k4: params.get('k4') === '1',
    forBrand: params.get('for') || '', forOnvif: params.get('foronvif') === '1', cam: params.get('cam') || '', rec: (params.get('rec') || '').split(',').filter(Boolean),
    sort: params.get('sort') || '',
  };
  const camCtx = st.cam && D.byId.get(st.cam);
  const ctxLabel = st.forBrand || st.cam || (st.format && (params.get('cam') || params.get('for')))
    ? `Showing recorders matched to ${camCtx ? `<a href="${D.camHref(camCtx)}">${esc(D.camName(camCtx))}</a>` : st.forBrand ? `a ${esc(st.forBrand)} camera${st.mp ? ` (${st.mp} MP)` : ''}${st.forOnvif ? ' with ONVIF' : ''}` : 'a camera'}. <a href="#" id="nf-ctx-clear">Clear</a>` : '';
  const sel = (id, opts, val, label) => `<label class="field"><span>${label}</span><select id="${id}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
  const ck = (id, label, on) => `<label class="check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}> ${label}</label>`;
  el.insertAdjacentHTML('beforeend', `
    ${ctxLabel ? `<div class="notice info">${ctxLabel}</div>` : ''}
    <div class="card" style="margin-bottom:12px">
      <div class="fields">
        <label class="field"><span>Search</span><input id="nf-q" type="search" value="${esc(st.q)}" placeholder="Brand, model, SKU…" autocomplete="off"></label>
        ${sel('nf-kind', [['', 'Any'], ['nvr', 'NVR'], ['dvr', 'DVR'], ['hybrid', 'Hybrid DVR']], st.kind, 'Kind')}
        ${lockBrand ? '' : sel('nf-brand', [['', 'All brands'], ...brands.map(b => [b, b])], st.brand, 'Brand')}
        ${sel('nf-ch', [[0, 'Any'], [4, '4+'], [8, '8+'], [16, '16+'], [32, '32+'], [64, '64+'], [128, '128+']], st.ch, 'Channels')}
        ${sel('nf-format', [['', 'Any'], ...Object.entries(D.FORMAT_LABEL)], st.format, 'Coax format')}
        ${sel('nf-mp', [[0, 'Any'], [4, '4 MP+'], [5, '5 MP+'], [8, '8 MP (4K)+'], [12, '12 MP+'], [32, '32 MP+']], st.mp, 'Max camera resolution')}
        ${sel('nf-bays', [[0, 'Any'], [1, '1+'], [2, '2+'], [4, '4+'], [8, '8+']], st.bays, 'Drive bays')}
        ${sel('nf-mbps', [[0, 'Any'], [40, '40 Mbps+'], [80, '80 Mbps+'], [160, '160 Mbps+'], [256, '256 Mbps+'], [512, '512 Mbps+']], st.mbps, 'Incoming bandwidth')}
      </div>
      <div class="row-flex" style="margin-top:10px">${ck('nf-poe', 'Built-in PoE', st.poe)}${ck('nf-onvif', 'States ONVIF', st.onvif)}${ck('nf-ndaa', 'NDAA compliant', st.ndaa)}${ck('nf-raid', 'RAID', st.raid)}${ck('nf-k4', '4K video output', st.k4)}${ck('nf-current', 'Hide discontinued', st.current)}
        <span class="spacer"></span><button class="btn btn-sm btn-reset" id="nf-reset" type="button">Reset</button></div>
    </div>
    <div class="filter-chips" id="nf-chips"></div>
    <div class="action-bar"><span class="results-count" id="nf-count"></span>
      <div class="action-bar-right"><button class="btn btn-sm btn-green" id="nf-cmp" type="button" disabled>Compare (0)</button><button class="btn btn-sm" id="nf-csv" type="button">↓ CSV</button></div></div>
    <div id="nf-table"></div>`);
  let shown = 100, sortKey = null, dir = 1, list = [];
  const [sk, sd] = st.sort.split('-');
  if (COLS.some(c => c[0] === sk && c[2])) { sortKey = sk; dir = sd === 'asc' ? 1 : -1; }
  const ctx = { forBrand: st.forBrand, forOnvif: st.forOnvif, format: st.format, cam: st.cam, rec: st.rec };
  const apply = () => {
    const q = st.q.trim().toLowerCase();
    list = all.filter(r => {
      const x = row(r);
      if (!accepts(r, ctx)) return false;
      if (st.kind && r.kind !== st.kind) return false;
      if (st.brand && r.brand !== st.brand) return false;
      if (st.ch && x.ch < st.ch) return false;
      if (st.format && !x.f.includes(st.format)) return false;
      if (st.poe && !(x.poe > 0)) return false;
      if (st.ndaa && r.ndaa_compliant !== true) return false;
      if (st.current && x.d) return false;
      if (st.onvif && !x.on) return false;
      if (st.mp && x.mp != null && x.mp + 0.05 < st.mp) return false;
      if (st.bays && !(x.bays >= st.bays)) return false;
      if (st.mbps && !(x.mbps >= st.mbps)) return false;
      if (st.raid && !x.rd) return false;
      if (st.k4 && !x.k4) return false;
      return !q || D.textMatch(x.hay, x.hayc, q);
    });
    const col = COLS.find(c => c[0] === sortKey);
    list.sort(col ? (a, b) => { const p = col[2](a), q2 = col[2](b); return (typeof p === 'number' ? p - q2 : String(p).localeCompare(String(q2))) * dir; } : D.recOrder);
    shown = 100; draw(); chips();
    const p = {};
    if (st.q.trim()) p.q = st.q.trim();
    for (const k of ['kind', 'format']) if (st[k]) p[k] = st[k];
    if (st.brand && !lockBrand) p.brand = st.brand;
    for (const k of ['ch', 'mp', 'bays', 'mbps']) if (st[k]) p[k] = st[k];
    for (const k of ['poe', 'ndaa', 'current', 'onvif', 'raid', 'k4']) if (st[k]) p[k] = 1;
    if (st.forBrand) p.for = st.forBrand;
    if (st.forOnvif) p.foronvif = 1;
    if (st.cam) p.cam = st.cam;
    if (st.rec.length) p.rec = st.rec.join(',');
    if (sortKey) p.sort = sortKey + '-' + (dir > 0 ? 'asc' : 'desc');
    D.setParams(p);
  };
  const draw = () => {
    D.$('nf-count').textContent = `${D.n(list.length)} of ${D.n(all.length)} recorders`;
    D.$('nf-cmp').textContent = `Compare (${picks.length})`; D.$('nf-cmp').disabled = picks.length < 2;
    D.$('nf-table').innerHTML = list.length ? `<div class="dt-wrap"><table class="dt"><thead><tr>${COLS.map(([k, l, s]) => `<th ${s ? `class="sortable${sortKey === k ? ' sorted' : ''}" data-sort="${k}"` : ''} scope="col">${l}${sortKey === k ? (dir > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('')}</tr></thead>
      <tbody>${list.slice(0, shown).map(r => `<tr>${COLS.map(([k]) => cell(r, k)).join('')}</tr>`).join('')}</tbody></table>
      ${list.length > shown ? `<div class="more-row"><button class="btn btn-sm" type="button" data-more>Show ${D.n(Math.min(100, list.length - shown))} more</button></div>` : ''}</div>`
      : '<div class="empty"><h2>No recorders match</h2><p>Loosen a filter.</p></div>';
  };
  const chips = () => {
    const c = [];
    if (st.q.trim()) c.push(['q', 'Search: ' + st.q.trim()]);
    if (st.kind) c.push(['kind', 'Kind: ' + D.KIND_LABEL[st.kind]]);
    if (st.brand && !lockBrand) c.push(['brand', 'Brand: ' + st.brand]);
    if (st.ch) c.push(['ch', st.ch + '+ channels']);
    if (st.format) c.push(['format', 'Format: ' + D.FORMAT_LABEL[st.format]]);
    if (st.mp) c.push(['mp', st.mp + ' MP+ cameras']);
    if (st.bays) c.push(['bays', st.bays + '+ bays']);
    if (st.mbps) c.push(['mbps', st.mbps + '+ Mbps']);
    [['poe', 'PoE'], ['onvif', 'ONVIF'], ['ndaa', 'NDAA'], ['raid', 'RAID'], ['k4', '4K output'], ['current', 'Hide discontinued']].forEach(([k, l]) => { if (st[k]) c.push([k, l]); });
    D.$('nf-chips').innerHTML = c.map(([k, l]) => `<span class="chip">${esc(l)} <span class="chip-close" role="button" tabindex="0" data-k="${k}" aria-label="Remove filter">✕</span></span>`).join('');
  };
  const ids = { 'nf-q': 'q', 'nf-kind': 'kind', 'nf-brand': 'brand', 'nf-ch': 'ch', 'nf-format': 'format', 'nf-mp': 'mp', 'nf-bays': 'bays', 'nf-mbps': 'mbps',
    'nf-poe': 'poe', 'nf-onvif': 'onvif', 'nf-ndaa': 'ndaa', 'nf-raid': 'raid', 'nf-k4': 'k4', 'nf-current': 'current' };
  const sync = () => { for (const [id, k] of Object.entries(ids)) { const e = D.$(id); if (!e) continue; if (e.type === 'checkbox') e.checked = st[k]; else e.value = st[k] || (typeof st[k] === 'number' ? 0 : ''); } };
  for (const [id, k] of Object.entries(ids)) {
    const e = D.$(id); if (!e) continue;
    e.addEventListener(id === 'nf-q' ? 'input' : 'change', () => { st[k] = e.type === 'checkbox' ? e.checked : (typeof st[k] === 'number' ? +e.value || 0 : e.value); apply(); });
  }
  D.$('nf-chips').onclick = e => { const x = e.target.closest('[data-k]'); if (!x) return; const k = x.dataset.k; st[k] = typeof st[k] === 'boolean' ? false : typeof st[k] === 'number' ? 0 : ''; sync(); apply(); };
  D.$('nf-reset').onclick = () => { Object.assign(st, { q: '', kind: '', brand: lockBrand || '', ch: 0, format: '', poe: false, ndaa: false, current: false, onvif: false, mp: 0, bays: 0, mbps: 0, raid: false, k4: false }); sync(); apply(); };
  const clr = D.$('nf-ctx-clear');
  if (clr) clr.onclick = e => { e.preventDefault(); location.hash = '#/nvrs'; };
  D.$('nf-table').onclick = e => {
    const th = e.target.closest('th[data-sort]');
    if (th) { const k = th.dataset.sort; const col = COLS.find(c => c[0] === k); dir = sortKey === k ? -dir : (col[3] ? -1 : 1); sortKey = k; apply(); return; }
    if (e.target.closest('[data-more]')) { shown += 100; draw(); return; }
    const cb = e.target.closest('[data-pick]');
    if (cb) {
      const id = cb.dataset.pick;
      if (picks.includes(id)) picks = picks.filter(x => x !== id);
      else if (picks.length < 4) picks.push(id);
      else { cb.checked = false; D.flash('You can compare up to 4 recorders.'); }
      savePicks(); D.$('nf-cmp').textContent = `Compare (${picks.length})`; D.$('nf-cmp').disabled = picks.length < 2;
    }
  };
  D.$('nf-cmp').onclick = () => { location.hash = D.href('/nvrs/compare', { ids: picks.join(',') }); };
  D.$('nf-csv').onclick = () => D.download(D.csv(['id', 'brand', 'model', 'kind', 'ip_channels', 'analog_channels', 'total_channels', 'poe_ports', 'bays', 'tb_per_bay', 'max_camera_mp', 'incoming_mbps', 'analog_formats', 'onvif', 'ndaa_compliant', 'status'],
    list.map(r => { const x = row(r); return [r.id, r.brand, r.model, r.kind, x.ip, x.an, x.t, x.poe, x.bays, x.tb, x.mp, x.mbps, x.f.join(';'), x.on ? 'yes' : '', r.ndaa_compliant == null ? '' : r.ndaa_compliant, r.status || '']; })), 'recorders-export.csv', 'text/csv');
  apply();
}
const needNvrs = async (el, alive) => {
  try {
    await D.loadNvrs();
    const valid = picks.filter(id => D.nvrById.has(id));
    if (valid.length !== picks.length) { picks = valid; savePicks(); }
    return alive();
  } catch (e) {
    el.innerHTML = `<div class="empty"><h2>Recorders unavailable</h2><p>nvrs.json could not be loaded (${esc(e.message)}).</p></div>`; return false;
  }
};

D.route('nvrs', /^\/nvrs$/, async (el, _m, params, alive) => {
  if (!await needNvrs(el, alive)) return;
  D.setTitle('Recorders (NVR / DVR)');
  const kinds = { nvr: 0, dvr: 0, hybrid: 0 }; for (const r of D.nvrs) if (r.kind in kinds) kinds[r.kind]++;
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Recorders']])}
    <h1 class="page-title">Recorder finder</h1>
    <p class="page-sub">${D.n(D.nvrs.length)} recorders from ${D.n(new Set(D.nvrs.map(r => r.brand)).size)} brands: ${D.n(kinds.nvr)} NVRs, ${D.n(kinds.dvr)} DVRs, ${D.n(kinds.hybrid)} hybrid DVRs.</p>`;
  finder(el, params, null);
}, { nav: 'nvrs' });

/* ── Recorder compare (#/nvrs/compare?ids=) ─────────────────────── */
const NVR_ROWS = [
  ['Brand', r => r.brand], ['Kind', r => D.KIND_LABEL[r.kind] || r.kind], ['Series', r => r.series], ['Status', r => r.status],
  ['IP channels', r => num(r.channels && r.channels.ip)], ['Analog channels', r => num(r.channels && r.channels.analog)], ['Total channels', r => num(r.channels && r.channels.total)],
  ['Coax formats', r => D.list(r.analog_formats, f => D.FORMAT_LABEL[f] || f)],
  ['Incoming bandwidth', r => r.bandwidth && r.bandwidth.incoming_mbps != null ? r.bandwidth.incoming_mbps + ' Mbps' : null],
  ['Outgoing bandwidth', r => r.bandwidth && r.bandwidth.outgoing_mbps != null ? r.bandwidth.outgoing_mbps + ' Mbps' : null],
  ['Max camera resolution', r => r.video && r.video.max_camera_mp != null ? r.video.max_camera_mp + ' MP' : null],
  ['Decoding codecs', r => D.list(r.video && r.video.decoding_codecs)], ['Decoding capability', r => r.video && r.video.decoding_capability],
  ['Video outputs', r => D.list(r.video && r.video.outputs)],
  ['Drive bays', r => num(r.storage && r.storage.bays)], ['Max per bay', r => r.storage && r.storage.max_capacity_per_bay_tb != null ? r.storage.max_capacity_per_bay_tb + ' TB' : null],
  ['RAID', r => D.list(r.storage && r.storage.raid)], ['Built-in storage', r => r.storage && r.storage.built_in],
  ['PoE ports', r => num(r.poe && r.poe.ports)], ['PoE budget', r => r.poe && r.poe.budget_w != null ? r.poe.budget_w + ' W' : null],
  ['Ethernet', r => r.network ? [r.network.ethernet_ports != null ? r.network.ethernet_ports + ' port(s)' : null, r.network.ethernet_speed_mbps != null ? r.network.ethernet_speed_mbps + ' Mbps' : null].filter(Boolean).join(' · ') : null],
  ['Protocols', r => D.list(r.protocols)], ['NDAA compliant', r => D.yesNo(r.ndaa_compliant)], ['Cloud dependency', r => r.cloud_dependency],
  ['Power', r => r.power && r.power.supply], ['Consumption', r => r.power && r.power.consumption_w != null ? r.power.consumption_w + ' W' : null],
  ['Form factor', r => r.form_factor], ['Released', r => r.release_year], ['Last verified', r => r.last_verified],
];
D.route('nvr-compare', /^\/nvrs\/compare$/, async (el, _m, params, alive) => {
  if (!await needNvrs(el, alive)) return;
  D.setTitle('Compare recorders');
  let ids = (params.get('ids') || picks.join(',')).split(',').filter(id => D.nvrById.has(id)).slice(0, 4);
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Recorders', '#/nvrs'], ['Compare']])}
    <h1 class="page-title">Compare recorders</h1>
    <p class="page-sub">Rows where the values differ are highlighted. Pick recorders in the <a href="#/nvrs">finder</a>.</p>
    <label class="check" style="margin-bottom:10px"><input type="checkbox" id="nc-diff"> Only show differences</label>
    <div id="nc-out"></div>`;
  const draw = () => {
    const recs = ids.map(id => D.nvrById.get(id));
    const onlyDiff = D.$('nc-diff').checked;
    if (!recs.length) { D.$('nc-out').innerHTML = '<div class="empty"><p>No recorders picked.</p></div>'; return; }
    D.$('nc-out').innerHTML = `<div class="dt-wrap"><table class="dt"><thead><tr><th>Spec</th>${recs.map(r => `<th style="min-width:180px"><a href="${D.nvrHref(r)}">${esc(r.brand)} ${esc(r.model)}</a><br><button class="btn btn-sm" type="button" data-rm="${esc(r.id)}" style="margin-top:4px">Remove</button></th>`).join('')}</tr></thead><tbody>
      ${NVR_ROWS.map(([label, fn]) => {
        const vals = recs.map(r => { const v = fn(r); return v == null || v === '' ? null : String(v); });
        if (vals.every(v => v == null)) return '';
        const diff = recs.length > 1 && new Set(vals.map(v => v == null ? '∅' : v)).size > 1;
        if (onlyDiff && !diff) return '';
        return `<tr class="${diff ? 'diff' : ''}"><th scope="row">${esc(label)}</th>${vals.map(v => `<td class="wrap">${v == null ? '<span class="dim">—</span>' : esc(v)}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table></div>`;
    D.setParams({ ids: ids.join(',') });
  };
  D.$('nc-out').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { ids = ids.filter(x => x !== b.dataset.rm); picks = ids.slice(); savePicks(); draw(); } };
  D.$('nc-diff').onchange = draw;
  draw();
}, { nav: 'nvrs' });

D.route('nvrs-brand', /^\/nvrs\/([^/]+)$/, async (el, [slug], params, alive) => {
  if (!await needNvrs(el, alive)) return;
  const name = [...new Set(D.nvrs.map(r => r.brand))].find(b => D.slug(b) === slug);
  if (!name) { el.innerHTML = `<div class="empty"><h2>No recorders for “${esc(slug)}”</h2><p><a href="#/nvrs">All recorders</a></p></div>`; return; }
  D.setTitle(name + ' recorders');
  const recs = D.nvrs.filter(r => r.brand === name);
  const k = { nvr: 0, dvr: 0, hybrid: 0 }; for (const r of recs) if (r.kind in k) k[r.kind]++;
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Recorders', '#/nvrs'], [name]])}
    <h1 class="page-title">${esc(name)} recorders</h1>
    <p class="page-sub">${D.n(recs.length)} recorders: ${D.n(k.nvr)} NVR, ${D.n(k.dvr)} DVR, ${D.n(k.hybrid)} hybrid.${D.brandBySlug.has(slug) ? ` <a href="#/brand/${esc(slug)}">${esc(name)} cameras →</a>` : ''}</p>`;
  finder(el, params, name);
}, { nav: 'nvrs' });

/* ── Recorder page (#/nvr/<id>) ─────────────────────────────────── */
let listedIds = null; // camera ids named by any closed-list recorder
const formatCache = new Map();
const camFormats = c => { if (!formatCache.has(c.id)) formatCache.set(c.id, D.cameraFormats(c)); return formatCache.get(c.id); };
const genericIp = c => {
  if (!D.isIp(c)) return false;
  const a = D.streamAccess(c);
  const recordable = (a !== 'app' && a !== 'cloud') || (c.storage && c.storage.nvr_compatible === true);
  if (!recordable) return false;
  if (!listedIds) { listedIds = new Set(); for (const r of D.nvrs) for (const id of r.compatible_cameras || []) listedIds.add(id); }
  const hasLocal = (c.protocols || []).some(p => p === 'rtsp' || p === 'onvif');
  const listed = listedIds.has(c.id) || ((c.storage && c.storage.compatible_recorders) || []).length > 0;
  return !(listed && !hasLocal);
};
/** Cameras the dataset expects to work with this recorder, from stated specs. */
const camerasFor = r => {
  if (D.recClosed(r)) return { listed: r.compatible_cameras.map(id => D.byId.get(id)).filter(Boolean) };
  const x = row(r);
  const hasIp = (x.ip || 0) > 0, formats = x.f;
  const same = [], onvif = [], coax = [];
  for (const c of D.cams) {
    const named = ((c.storage && c.storage.compatible_recorders) || []).includes(r.id);
    const ipOk = hasIp && genericIp(c) && (x.mp == null || D.camMpInt(c) <= x.mp + 0.05) && (c.brand === r.brand || (x.on && (c.protocols || []).includes('onvif')));
    const coaxOk = formats.length && D.isCoax(c) && camFormats(c).some(f => formats.includes(f));
    if (ipOk || (named && !coaxOk)) (c.brand === r.brand ? same : onvif).push(c);
    if (coaxOk) coax.push(c);
  }
  return { same, onvif, coax };
};
D.route('nvr', /^\/nvr\/(.+)$/, async (el, [id], params, alive) => {
  if (!await needNvrs(el, alive)) return;
  const r = D.nvrById.get(id);
  if (!r) { el.innerHTML = `<div class="empty"><h2>Recorder not found</h2><p><a href="#/nvrs">Recorder finder</a></p></div>`; return; }
  D.setTitle(r.brand + ' ' + r.model);
  const ch = r.channels || {}, st = r.storage || {}, v = r.video || {}, bw = r.bandwidth || {}, poe = r.poe || {}, net = r.network || {}, pw = r.power || {}, au = r.audio || {}, al = r.alarm || {};
  const picked = picks.includes(r.id);
  const b = [badge(D.KIND_LABEL[r.kind] || r.kind || 'Recorder', 'badge-type')];
  if (r.status === 'discontinued') b.push(badge('Discontinued', 'badge-bad')); else if (r.status) b.push(badge(r.status, 'badge-plain'));
  if (r.ndaa_compliant === true) b.push(badge('NDAA compliant', 'badge-ok')); else if (r.ndaa_compliant === false) b.push(badge('Not NDAA compliant', 'badge-bad'));
  if (D.recClosed(r)) b.push(badge('Takes only listed cameras', 'badge-warn'));
  const summary = [D.KIND_LABEL[r.kind] || 'recorder', chText(r) !== '—' ? `${chText(r)} channels` : null, v.max_camera_mp != null ? `cameras up to ${v.max_camera_mp} MP` : null,
    D.isNum(poe.ports) ? `${poe.ports} PoE ports` : null, D.isNum(st.bays) ? `${st.bays} drive bay${st.bays === 1 ? '' : 's'}${D.isNum(st.max_capacity_per_bay_tb) ? ` (up to ${st.max_capacity_per_bay_tb} TB each)` : ''}` : null].filter(Boolean);
  el.innerHTML = `${D.crumbs([['Cameras', '#/'], ['Recorders', '#/nvrs'], [r.brand, '#/nvrs/' + D.slug(r.brand)], [r.model]])}
    <h1 class="page-title">${esc(r.brand)} ${esc(r.model)}</h1>
    <div class="badges">${b.join('')}</div>
    <p class="lead">${esc(`The ${r.brand} ${r.model} is ${/^(NVR|[aeiou])/i.test(summary[0]) ? 'an' : 'a'} ${summary.join(', ')}.`)}</p>
    <div class="row-flex" style="margin-bottom:18px">
      <button class="btn btn-sm ${picked ? 'btn-green' : ''}" id="nv-pick" type="button">${picked ? '✓ In compare' : '+ Compare'}</button>
      ${!D.recClosed(r) && (ch.ip || 0) > 0 ? `<a class="btn btn-sm" href="${D.href('/bandwidth', { rec: r.id, cams: Math.min(ch.ip, 1000) })}">Will my cameras fit?</a>` : ''}
      <button class="btn btn-sm" id="nv-json" type="button">↓ JSON record</button>
    </div>
    <div class="grid grid-2">
      ${card('Channels & video', kv([['IP channels', num(ch.ip) != null ? String(ch.ip) : null], ['Analog channels', num(ch.analog) != null ? String(ch.analog) : null], ['Total channels', num(ch.total) != null ? String(ch.total) : null],
        ['Coax formats', D.list(r.analog_formats, f => D.FORMAT_LABEL[f] || f)], ['Max camera resolution', v.max_camera_mp != null ? v.max_camera_mp + ' MP' : null],
        ['Decoding codecs', D.list(v.decoding_codecs)], ['Decoding capability', v.decoding_capability], ['Video outputs', D.list(v.outputs)]]))}
      ${card('Bandwidth & network', kv([['Incoming', bw.incoming_mbps != null ? bw.incoming_mbps + ' Mbps' : null], ['Outgoing', bw.outgoing_mbps != null ? bw.outgoing_mbps + ' Mbps' : null], ['Total', bw.total_mbps != null ? bw.total_mbps + ' Mbps' : null],
        ['Ethernet ports', num(net.ethernet_ports) != null ? String(net.ethernet_ports) : null], ['Ethernet speed', net.ethernet_speed_mbps != null ? net.ethernet_speed_mbps + ' Mbps' : null],
        ['PoE ports', num(poe.ports) != null ? String(poe.ports) : null], ['PoE budget', poe.budget_w != null ? poe.budget_w + ' W' : null], ['PoE standard', poe.standard],
        ['Protocols', D.list(r.protocols)], ['Remote connections', r.remote_connections != null ? String(r.remote_connections) : null], ['Cloud dependency', r.cloud_dependency]]))}
      ${card('Storage', kv([['Drive bays', num(st.bays) != null ? String(st.bays) : null], ['Interface', st.interface], ['Max per bay', st.max_capacity_per_bay_tb != null ? st.max_capacity_per_bay_tb + ' TB' : null],
        ['Max total', D.isNum(st.bays) && D.isNum(st.max_capacity_per_bay_tb) ? st.bays * st.max_capacity_per_bay_tb + ' TB' : null], ['RAID', D.list(st.raid)], ['eSATA ports', st.esata_ports != null ? String(st.esata_ports) : null], ['Built-in', st.built_in]]))}
      ${card('Physical & power', kv([['Form factor', r.form_factor], ['Power supply', pw.supply], ['Consumption', pw.consumption_w != null ? pw.consumption_w + ' W' + (pw.consumption_condition ? ' (' + pw.consumption_condition + ')' : '') : null],
        ['Dimensions', r.dimensions_mm != null ? (/mm/i.test(String(r.dimensions_mm)) ? String(r.dimensions_mm) : D.withUnitEnd(r.dimensions_mm, 'mm')) : null],
        ['Weight', D.isNum(r.weight_g) ? (r.weight_g >= 1000 ? r.weight_g / 1000 + ' kg' : r.weight_g + ' g') + (r.weight_condition ? ' (' + r.weight_condition + ')' : '') : null],
        ['Operating temp.', r.operating_temp_c != null ? D.withUnitEnd(r.operating_temp_c, '°C') : null], ['USB ports', r.usb_ports != null ? String(r.usb_ports) : null],
        ['Alarm in / out', al.inputs != null || al.outputs != null ? `${al.inputs != null ? al.inputs : '—'} / ${al.outputs != null ? al.outputs : '—'}` : null],
        ['Audio in / out', au.inputs != null || au.outputs != null ? `${au.inputs != null ? au.inputs : '—'} / ${au.outputs != null ? au.outputs : '—'}` : null], ['Two-way audio', D.yesNo(au.two_way)]]))}
      ${card('Identity', kv([['Series', r.series], ['Aliases / SKUs', D.list(r.aliases)], ['Released', r.release_year != null ? String(r.release_year) : null], ['NDAA compliant', D.yesNo(r.ndaa_compliant)],
        ['Dataset id', r.id], ['Added to dataset', r.added], ['Last verified', r.last_verified]]))}
    </div>
    ${(r.features || []).length ? `<div class="card" style="margin-top:14px"><h2 class="card-title">Features</h2><div class="features-list">${r.features.map(f => `<span class="feature-tag">${esc(f)}</span>`).join('')}</div></div>` : ''}
    ${(r.notes || []).length ? card('Notes', `<ul style="margin-left:18px">${(Array.isArray(r.notes) ? r.notes : [r.notes]).map(n => `<li>${esc(n)}</li>`).join('')}</ul>`).replace('<div class="card">', '<div class="card" style="margin-top:14px">') : ''}
    <h2 class="sec">Cameras that should work</h2><div id="nv-cams"><p class="muted">Matching cameras…</p></div>
    ${(r.sources || []).length ? `<div class="card" style="margin-top:14px"><h2 class="card-title">Sources</h2>${r.sources.map(s => `<div style="word-break:break-all">${D.ext(s)}</div>`).join('')}</div>` : ''}`;
  D.$('nv-pick').onclick = () => {
    if (picks.includes(r.id)) picks = picks.filter(x => x !== r.id); else if (picks.length < 4) picks.push(r.id); else { D.flash('You can compare up to 4 recorders.'); return; }
    savePicks();
    const on = picks.includes(r.id);
    D.$('nv-pick').className = 'btn btn-sm' + (on ? ' btn-green' : ''); D.$('nv-pick').textContent = on ? '✓ In compare' : '+ Compare';
    if (picks.length >= 2) D.flash(`${picks.length} recorders picked — open Recorders › Compare`);
  };
  D.$('nv-json').onclick = () => D.download(JSON.stringify(r, null, 2) + '\n', r.id + '.json', 'application/json');
  // Matching ~30k cameras takes a moment; let the page paint first.
  setTimeout(() => {
    if (!alive()) return;
    const out = D.$('nv-cams');
    const m = camerasFor(r);
    if (m.listed) {
      out.innerHTML = `<p style="margin-bottom:8px">The maker lists ${D.n(m.listed.length)} camera${m.listed.length === 1 ? '' : 's'} in the dataset for this recorder; it does not take other cameras.</p><div id="nv-t1"></div>`;
      D.cameraTable(D.$('nv-t1'), m.listed, { cols: ['cmp', 'brand', 'model', 'type', 'mp', 'power'] });
      return;
    }
    const parts = [];
    if (m.same.length) parts.push(['same', `${D.n(m.same.length)} ${esc(r.brand)} IP camera${m.same.length === 1 ? '' : 's'}`, m.same]);
    if (m.onvif.length) parts.push(['onvif', `${D.n(m.onvif.length)} ONVIF camera${m.onvif.length === 1 ? '' : 's'} from other brands`, m.onvif]);
    if (m.coax.length) parts.push(['coax', `${D.n(m.coax.length)} coax camera${m.coax.length === 1 ? '' : 's'} sharing a stated format`, m.coax]);
    out.innerHTML = parts.length ? `<p class="muted small" style="margin-bottom:8px">From stated specs: IP channels, maximum camera resolution${row(r).mp != null ? ` (${row(r).mp} MP)` : ''}, same brand or ONVIF on both sides, and coax formats. ONVIF only promises basic video.</p>`
      + parts.map(([k, label]) => `<h3 class="sub">${label}</h3><div id="nv-t-${k}"></div>`).join('')
      : '<p class="muted">No camera in the dataset can be matched to this recorder from stated specs.</p>';
    for (const [k, , list] of parts) D.cameraTable(D.$('nv-t-' + k), list.sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)), { cols: ['cmp', 'brand', 'model', 'type', 'mp', 'cfg'], step: 25 });
  }, 0);
}, { nav: 'nvrs' });
})();
