"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { loadCameras, validate } = require("../scripts/build");
const { lintCameras, lintRecorders } = require("../scripts/lint-data");

const ROOT = path.resolve(__dirname, "..");
const FIXTURES = path.join(__dirname, "fixtures");
const VALID_DIR = path.join(FIXTURES, "valid");
const INVALID_DIR = path.join(FIXTURES, "invalid");

function runBuildValidation(camerasDir) {
  const entries = loadCameras(camerasDir, ROOT, { exitOnError: false });
  return validate(entries.map((e) => e.cam), { exitOnError: false });
}

function runLint(camDir, opts = {}) {
  return lintCameras({ camDir, fix: false, exitOnError: false, silent: true, ...opts });
}

describe("build.js validation", () => {
  it("passes on valid camera fixture", () => {
    const res = runBuildValidation(VALID_DIR);
    assert.equal(res.ok, true);
    assert.deepEqual(res.errors, []);
  });

  it("fails on schema validation error (missing required field)", () => {
    const res = runBuildValidation(path.join(INVALID_DIR, "schema-error"));
    assert.equal(res.ok, false);
    assert.ok(
      res.errors.some((e) => e.includes("must have required property 'type'")),
      `expected schema error, got: ${res.errors.join("; ")}`
    );
  });

  it("fails when resolution sets max_width without max_height (#169)", () => {
    const res = runBuildValidation(path.join(INVALID_DIR, "lone-max-width"));
    assert.equal(res.ok, false);
    assert.ok(
      res.errors.some((e) => e.includes("max_width") && e.includes("both")),
      `expected lone max_width error, got: ${res.errors.join("; ")}`
    );
  });
});

describe("lint-data.js rules", () => {
  it("warns about records that share a model or alias once spelling is ignored (W4 / #496)", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-lint-"));
    try {
      const brandDir = path.join(tmp, "acme");
      fs.mkdirSync(brandDir, { recursive: true });
      const add = (id, model, aliases) =>
        fs.writeFileSync(path.join(brandDir, `${id}.json`), JSON.stringify({ id, model, aliases }, null, 2) + "\n");
      add("a", "DH-TPC-1(SU)");
      add("b", "TPC-1SU");
      add("c", "CAM-2K");
      add("d", "CAM-2K+");
      add("e", "OTHER", ["cam 2 k"]);
      add("f", "F-1", ["Series X"]);
      add("g", "G-1", ["Series X"]);
      const dupes = runLint(tmp).warnings;
      assert.equal(dupes.length, 2, dupes.join("\n"));
      assert.ok(dupes.some((w) => w.includes("a.json") && w.includes("b.json")));
      assert.ok(dupes.some((w) => w.includes("c.json") && w.includes('e.json (alias "cam 2 k")')));
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("passes on valid camera fixture", () => {
    const res = runLint(VALID_DIR);
    assert.equal(res.files.length, 1);
    assert.deepEqual(res.errors, []);
  });

  it("catches degree symbol in field_of_view_deg (E6)", () => {
    const res = runLint(path.join(INVALID_DIR, "fov-degree-symbol"));
    assert.ok(
      res.errors.some((e) => e.includes('field_of_view_deg contains "°"')),
      `expected degree-symbol error, got: ${res.errors.join("; ")}`
    );
  });

  it("catches weatherproof ip_rating paired with indoor-only environment (E1 / #123)", () => {
    const res = runLint(path.join(INVALID_DIR, "weatherproof-indoor"));
    assert.ok(
      res.errors.some((e) => e.includes('environment is ["indoor"] only')),
      `expected weatherproof-indoor error, got: ${res.errors.join("; ")}`
    );
  });

  it("catches non-canonical JSON formatting (E5)", () => {
    const res = runLint(path.join(INVALID_DIR, "non-canonical"));
    assert.ok(
      res.errors.some((e) => e.includes("not in canonical 2-space JSON form")),
      `expected non-canonical error, got: ${res.errors.join("; ")}`
    );
  });

  it("reformats non-canonical JSON when fix is enabled", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-lint-"));
    try {
      const brandDir = path.join(tmp, "acme");
      fs.mkdirSync(brandDir, { recursive: true });
      fs.copyFileSync(
        path.join(INVALID_DIR, "non-canonical", "acme", "acme-unformatted.json"),
        path.join(brandDir, "acme-unformatted.json")
      );

      const fixRes = runLint(tmp, { fix: true });
      assert.equal(fixRes.fixed, 1);
      assert.deepEqual(fixRes.errors, []);

      const checkRes = runLint(tmp, { fix: false });
      assert.deepEqual(checkRes.errors, []);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("warns when the text states a spec the structured field lacks (#495)", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-lint-"));
    try {
      const brandDir = path.join(tmp, "acme");
      fs.mkdirSync(brandDir, { recursive: true });
      const write = (name, cam) =>
        fs.writeFileSync(path.join(brandDir, `${name}.json`), JSON.stringify({ id: name, ...cam }, null, 2) + "\n");

      write("gaps", {
        features: ["IP66 weatherproof", "ONVIF Profile S", "two-way audio", "H.265 compression"],
        power: { method: "PoE (802.3af)" },
      });
      write("negated", {
        features: [
          "IP68 housing",
          "IP65 only with the power adapter",
          "no ONVIF (proprietary MxPEG)",
          "ONVIF optional",
          "two-way audio via optional accessory",
          "built-in microphone (no two-way audio)",
        ],
        power: { method: "non-PoE 12V DC" },
      });
      write("filled", {
        features: ["IP66", "ONVIF", "two-way talk", "H.264"],
        ip_rating: "IP66",
        protocols: ["onvif"],
        audio: { two_way: false },
        video: { codecs: ["h264"] },
        power: { method: "PoE" },
        power_source: ["poe"],
      });

      const res = runLint(tmp);
      assert.deepEqual(res.errors, []);
      assert.equal(res.warnings.length, 5, res.warnings.join("\n"));
      assert.ok(res.warnings.every((w) => w.startsWith(path.join("acme", "gaps.json"))));
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("lints recorders for weight, dates, notes, canonical JSON, shared sources, and skips camera-only checks (#556)", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-nvr-lint-"));
    try {
      const brandDir = path.join(tmp, "acme");
      fs.mkdirSync(brandDir, { recursive: true });
      const write = (name, rec, canonical = true) =>
        fs.writeFileSync(
          path.join(brandDir, `${name}.json`),
          canonical ? JSON.stringify({ id: name, ...rec }, null, 2) + "\n" : JSON.stringify({ id: name, ...rec })
        );

      write("nvr-ok", {
        model: "NVR-100",
        weight_g: 4200,
        last_verified: "2026-11-01",
        features: ["ONVIF Profile S", "two-way audio", "H.265 compression"],
        sources: ["https://example.com/products/nvr-series"],
      });
      write("nvr-bad-weight", { model: "NVR-200", weight_g: -5 });
      write("nvr-bad-date", { model: "NVR-300", last_verified: "2026/11/01" });
      write("nvr-bad-notes", {
        model: "NVR-400",
        community_notes: [{ note: "from datasheet", source: "https://hikvision.com/spec.pdf" }],
      });
      write("nvr-noncanonical", { model: "NVR-500", sources: ["https://example.com/products/nvr-series"] }, false);

      const res = lintRecorders({ nvrDir: tmp, fix: false, exitOnError: false, silent: true });
      assert.equal(res.files.length, 5);
      assert.ok(res.errors.some((e) => e.includes("nvr-bad-weight") && e.includes("weight_g")));
      assert.ok(res.errors.some((e) => e.includes("nvr-bad-date") && e.includes("last_verified")));
      assert.ok(res.errors.some((e) => e.includes("nvr-bad-notes") && e.includes("manufacturer/datasheet")));
      assert.ok(res.errors.some((e) => e.includes("not in canonical 2-space JSON form")));
      assert.ok(res.warnings.some((w) => w.includes("source shared across 2 distinct models")));
      assert.ok(!res.warnings.some((w) => w.includes("is empty but the text says")));
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
