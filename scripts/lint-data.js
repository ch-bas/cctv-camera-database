#!/usr/bin/env node
/**
 * scripts/lint-data.js — data-consistency lint (CI idea #1).
 *
 * This COMPLEMENTS `scripts/build.js`, which already owns the hard schema gate
 * (AJV), duplicate-id, resolution-structure (#169), PTZ-drift (#124/#126),
 * placeholder-sentinel (#180) and reseller-source (#165) checks. This script
 * adds the cross-field CONSISTENCY invariants that a JSON Schema can't express.
 *
 *   ERRORS   → exit 1 (fails the PR). Kept to invariants the whole dataset
 *              currently satisfies, so `main` stays green.
 *   WARNINGS → advisory, printed but never fail CI.
 *
 * Usage:
 *   node scripts/lint-data.js          # lint (CI mode)
 *   node scripts/lint-data.js --fix    # additionally rewrite any JSON file
 *                                       # that isn't in canonical 2-space form
 *
 * See docs/ci.md for the full CI overview.
 */
"use strict";
const fs = require("fs");
const path = require("path");

// Anchor to the repo root, not the cwd, so it lints correctly when run from
// anywhere (CI, a subdir, an editor task) — matches build.js/gen-docs.js.
const CAM_DIR = path.join(__dirname, "..", "cameras");
const NVR_DIR = path.join(__dirname, "..", "nvrs");
const FIX = process.argv.includes("--fix");

// Manufacturer / datasheet-mirror domains. Mirrors build.js's OFFICIAL_DOMAINS
// (the isOfficialSource list) plus known datasheet-mirror hosts. A community
// note sourced from one of these is a datasheet fact → it's a spec, not a note.
const DATASHEET_DOMAINS = [
  "boschsecurity.com", "boschbuildingtechnologies.com", "keenfinity.tech",
  "tp-link.com", "tapo.com", "ui.com", "ubnt.com", "ajax.systems",
  "hanwhavision.com", "hanwhavisionamerica.com", "dahuasecurity.com",
  "hikvision.com", "reolink.com", "eufy.com", "arlo.com", "wyze.com",
  "ezviz.com", "imou.com", "aqara.com", "acti.com", "kedacom.com",
  "uniview.com", "uniarch.com", "avigilon.com", "axis.com", "vivotek.com",
  "tiandy.com", "annke.com", "amcrest.com", "lorex.com", "foscam.com",
  "instar.com", "instar.de", "cpplusworld.com", "specotech.com",
  "mi.com", "xiaomi.com", "tvt.net.cn", "arecontvision.com", "geovision.com",
  "hilook.com", "milesight.com", "sunell.com",
  // datasheet mirrors
  "axilogi.com",
];
const isDatasheetHost = (host) =>
  DATASHEET_DOMAINS.some((d) => host === d || host.endsWith("." + d));

// W3 — a spec stated in free text (features / power.method) while the matching
// structured field is empty (#495). Deliberately conservative: a mention that is
// negated, optional or about an accessory is skipped, so some real gaps are too.
const NOT_BUILT_IN = /\b(no|not|non|without|option(al)?|accessor(y|ies)|adapter|requires?|via|sold separately|variants?|models?|ready|unavailable)\b/i;
const FEATURE_CHECKS = [
  { field: "ip_rating", claim: /\bIP6[\dXK]/i, skip: /\b(housing|enclosure|case|mount|bracket|junction|box|panel)\b/i,
    missing: (c) => !c.ip_rating },
  { field: "protocols (onvif)", claim: /\bONVIF\b/i,
    missing: (c) => !(c.protocols || []).includes("onvif") },
  { field: "audio.two_way", claim: /\btwo[- ]way (audio|talk)\b/i,
    missing: (c) => c.audio?.two_way == null },
  { field: "video.codecs", claim: /\b(H\.?26[45]|MJPEG)/i,
    missing: (c) => !c.video?.codecs?.length },
  { field: "power_source (poe)", claim: /\bPoE|802\.3(af|at|bt)\b/i,
    skip: /\bPoC\b/, // power over coax borrows the 802.3 class names
    texts: (c) => [c.power?.method],
    missing: (c) => !(c.power_source || []).includes("poe") },
];

// W4 — two records in one brand folder whose model (or alias) is the same once
// spelling is ignored (#496). `+` and `.` are meaningful and are kept.
const modelKey = (model) => String(model).toLowerCase().replace(/^dh-/, "").replace(/[\s\-_()[\]{}/]/g, "");
// Groups of ids that are confirmed to be different products.
const DISTINCT = require("./duplicate-model-allowlist.json");

function duplicateModelWarnings(records) {
  const byKey = new Map(); // brand/key -> [{ id, file, model, isModel }]
  for (const { cam, file, brand } of records) {
    for (const [i, name] of [cam.model, ...(cam.aliases || [])].entries()) {
      if (typeof name !== "string") continue;
      const key = `${brand}/${modelKey(name)}`;
      const group = byKey.get(key) || [];
      if (!group.some((r) => r.file === file)) byKey.set(key, [...group, { id: cam.id, file, model: name, isModel: i === 0 }]);
    }
  }
  const out = new Set();
  for (const group of byKey.values()) {
    // Two records that only share an alias (a family name) are not flagged.
    if (group.length < 2 || !group.some((r) => r.isModel)) continue;
    if (DISTINCT.some((ids) => group.every((r) => ids.includes(r.id)))) continue;
    out.add(group.map((r) => `${r.file} (${r.isModel ? "" : "alias "}"${r.model}")`).join("  ↔  "));
  }
  return [...out];
}

// ── collect camera files ────────────────────────────────────────────────────
function collectJsonFiles(rootDir) {
  const files = [];
  if (!fs.existsSync(rootDir)) return files;
  for (const brand of fs.readdirSync(rootDir)) {
    const dir = path.join(rootDir, brand);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
      files.push(path.join(dir, f));
    }
  }
  return files;
}

const BENIGN_SHARE = /manualslib|manuals\.plus|\/dam\/|assets\.|\/support|\/brands?\/|\/category|\/collections?\/|\/products\/?(\?|#|$)|user-?manual|\.pdf(\?|$)|\/downloads?\/|\/faq|\/news|\/press|\/blog|\/article|difference|comparison|businesswire|notebookcheck|9to5|ces|\/(en|us|uk|in-en|kz\/en|mena-en)\/?$/i;
const modelRoot = (id) => id.replace(/-(mena|india|in|eu|us|uk|ca)$|-\d+mm$|-(white|black|w|b|telephoto|kit)$|-\d(mp|k)$/gi, "");

function checkCommonRecord(rec, raw, file, id, { fix, errors, warnings, bySource }) {
  // E3 — weight_g sanity (schema only checks it's a number).
  if (rec.weight_g != null && (typeof rec.weight_g !== "number" || rec.weight_g <= 0 || rec.weight_g > 100000)) {
    errors.push(`${id}: weight_g ${JSON.stringify(rec.weight_g)} is out of range (expected 0 < g ≤ 100000).`);
  }

  // E4 — last_verified, when present, must be an ISO date (YYYY-MM-DD).
  if (rec.last_verified != null && !/^\d{4}-\d{2}-\d{2}$/.test(String(rec.last_verified))) {
    errors.push(`${id}: last_verified "${rec.last_verified}" is not an ISO date (YYYY-MM-DD).`);
  }

  // E7 — community_notes hygiene (observed behaviors, NOT specs — see CONTRIBUTING).
  if (Object.prototype.hasOwnProperty.call(rec, "community_notes")) {
    const cn = rec.community_notes;
    if (Array.isArray(cn) && cn.length === 0) {
      errors.push(`${id}: community_notes is an empty array — remove the key instead.`);
    }
    for (const n of Array.isArray(cn) ? cn : []) {
      const src = typeof n.source === "string" ? n.source : "";
      let host = "";
      try { host = new URL(src).host.toLowerCase(); } catch { /* not a URL (e.g. "empirical") */ }
      if (host && isDatasheetHost(host)) {
        errors.push(`${id}: community_note source "${src}" is a manufacturer/datasheet domain — a datasheet fact is a spec, not a community note.`);
      }
      const text = String(n.note || "");
      if (/\b\d+\s?(MP|mp|fps|lux|mm|W|watt)\b/.test(text) && /\b(actually|really|should be|not\s+\d)\b/i.test(text)) {
        warnings.push(`${id}: community_note looks like a spec correction — should this go in the spec fields with a datasheet source? "${text.slice(0, 80)}${text.length > 80 ? "…" : ""}"`);
      }
      if (typeof n.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(n.date)) {
        const t = new Date(n.date + "T00:00:00Z").getTime();
        if (t - Date.now() > 30 * 24 * 3600 * 1000) warnings.push(`${id}: community_note date ${n.date} is >30 days in the future.`);
        if (new Date(n.date + "T00:00:00Z").getUTCFullYear() < 2015) warnings.push(`${id}: community_note date ${n.date} is before 2015 — check it.`);
      }
    }
  }

  // E5 — canonical formatting (2-space indent + trailing newline). Keeps diffs
  // clean. `--fix` rewrites; otherwise it's a hard error (the whole dataset was
  // canonicalised in #230, so this now stays enforced).
  let wasFixed = false;
  const canonical = JSON.stringify(rec, null, 2) + "\n";
  if (raw !== canonical) {
    if (fix) {
      fs.writeFileSync(file, canonical);
      wasFixed = true;
    } else {
      errors.push(`${file}: not in canonical 2-space JSON form (run \`npm run lint -- --fix\`).`);
    }
  }

  // Collect for W2 (shared source URLs).
  for (const s of rec.sources || []) {
    const url = typeof s === "string" ? s : s && s.url;
    if (url) (bySource[url] = bySource[url] || []).push(id);
  }

  return wasFixed;
}

function collectSharedSourceWarnings(bySource) {
  const warnings = [];
  const shared = Object.entries(bySource).filter(([, ids]) => ids.length > 1);
  for (const [url, ids] of shared) {
    if (BENIGN_SHARE.test(url)) continue;
    if (new Set(ids.map(modelRoot)).size <= 1) continue; // same model, different variant — fine
    warnings.push(`source shared across ${ids.length} distinct models — verify it covers each: ${url}  → ${ids.slice(0, 4).join(", ")}${ids.length > 4 ? " …" : ""}`);
  }
  return warnings;
}

function reportLint({ label, fileCount, fix, fixed, errors, warnings, featureWarnings = [], featureCounts = {}, duplicateWarnings }) {
  console.log(`Linted ${fileCount} ${label} files.`);
  if (fix && fixed) console.log(`\n🔧 Reformatted ${fixed} file(s) to canonical JSON.`);

  if (warnings.length) {
    console.log(`\n⚠  ${warnings.length} warning(s):`);
    for (const w of warnings.slice(0, 40)) console.log(`   • ${w}`);
    if (warnings.length > 40) console.log(`   … and ${warnings.length - 40} more.`);
  }

  if (featureWarnings.length) {
    console.log(`\n⚠  ${featureWarnings.length} spec(s) stated in text but missing from the structured field:`);
    for (const w of featureWarnings) console.log(`   • ${w}`);
    for (const [field, n] of Object.entries(featureCounts)) console.log(`   ${field}: ${n}`);
  }

  if (duplicateWarnings.length) {
    console.log(`\n⚠  ${duplicateWarnings.length} likely duplicate record(s) (allow real variants in scripts/duplicate-model-allowlist.json):`);
    for (const w of duplicateWarnings) console.log(`   • ${w}`);
  }

  if (errors.length) {
    console.error(`\n✗ ${errors.length} error(s):`);
    for (const e of errors) console.error(`   • ${e}`);
    console.error(`\nData-consistency lint FAILED (${label}).`);
  } else {
    console.log(`\n✓ Data-consistency lint passed for ${label} (${warnings.length + featureWarnings.length + duplicateWarnings.length} advisory warning(s)).`);
  }
}

function lintCameras({ camDir = CAM_DIR, fix = FIX, exitOnError = true, silent = false } = {}) {
  const files = collectJsonFiles(camDir);

  const errors = [];
  const warnings = [];
  const bySource = {}; // url -> [id, ...]
  const featureWarnings = []; // W3, listed after the other warnings
  const featureCounts = {}; // field -> number of W3 warnings
  const records = []; // parsed cameras, for W4
  let fixed = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    let cam;
    try {
      cam = JSON.parse(raw);
    } catch (err) {
      errors.push(`${file}: invalid JSON — ${err.message}`);
      continue;
    }
    const id = cam.id || file;
    const ip = cam.ip_rating || "";
    const env = cam.environment || [];

    // E1 — indoor/outdoor vs weather rating (the #123 correctness class).
    if (/IP\d[5-9]/.test(ip) && env.length === 1 && env[0] === "indoor") {
      errors.push(`${id}: ip_rating "${ip}" is weatherproof but environment is ["indoor"] only — should include "outdoor" (#123).`);
    }

    // E2 — ip_rating must contain at least one IEC 60529 IPxx token.
    if (ip && !/IP[\dX][\dX]/i.test(ip)) {
      errors.push(`${id}: ip_rating "${ip}" contains no valid IPxx code.`);
    }

    // E6 — field_of_view_deg must be normalised without the "°" symbol.
    if (typeof cam.field_of_view_deg === "string" && cam.field_of_view_deg.includes("°")) {
      errors.push(`${id}: field_of_view_deg contains "°" — strip the degree symbol.`);
    }

    if (checkCommonRecord(cam, raw, file, id, { fix, errors, warnings, bySource })) fixed++;

    records.push({ cam, file: path.relative(camDir, file), brand: path.basename(path.dirname(file)) });

    // W3 — see FEATURE_CHECKS.
    for (const { field, claim, skip, missing, texts = (c) => c.features || [] } of FEATURE_CHECKS) {
      if (!missing(cam)) continue;
      const text = texts(cam).find((t) => typeof t === "string" && claim.test(t) && !NOT_BUILT_IN.test(t) && !skip?.test(t));
      if (!text) continue;
      featureCounts[field] = (featureCounts[field] || 0) + 1;
      featureWarnings.push(`${path.relative(camDir, file)}: ${field} is empty but the text says "${text}"`);
    }
  }

  warnings.push(...collectSharedSourceWarnings(bySource));
  const duplicateWarnings = duplicateModelWarnings(records);

  if (!silent) {
    reportLint({ label: "camera", fileCount: files.length, fix, fixed, errors, warnings, featureWarnings, featureCounts, duplicateWarnings });
  }

  if (errors.length && exitOnError) process.exit(1);

  return { files, errors, warnings: [...warnings, ...featureWarnings, ...duplicateWarnings], fixed };
}

function lintRecorders({ nvrDir = NVR_DIR, fix = FIX, exitOnError = true, silent = false } = {}) {
  const files = collectJsonFiles(nvrDir);

  const errors = [];
  const warnings = [];
  const bySource = {};
  const records = [];
  let fixed = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    let rec;
    try {
      rec = JSON.parse(raw);
    } catch (err) {
      errors.push(`${file}: invalid JSON — ${err.message}`);
      continue;
    }
    const id = rec.id || file;

    if (checkCommonRecord(rec, raw, file, id, { fix, errors, warnings, bySource })) fixed++;

    records.push({ cam: rec, file: path.relative(nvrDir, file), brand: path.basename(path.dirname(file)) });
  }

  warnings.push(...collectSharedSourceWarnings(bySource));
  const duplicateWarnings = duplicateModelWarnings(records);

  if (!silent) {
    reportLint({ label: "recorder", fileCount: files.length, fix, fixed, errors, warnings, duplicateWarnings });
  }

  if (errors.length && exitOnError) process.exit(1);

  return { files, errors, warnings: [...warnings, ...duplicateWarnings], fixed };
}

if (require.main === module) {
  const camRes = lintCameras({ exitOnError: false });
  console.log("");
  const nvrRes = lintRecorders({ exitOnError: false });
  if (camRes.errors.length || nvrRes.errors.length) process.exit(1);
}

module.exports = { lintCameras, lintRecorders };
