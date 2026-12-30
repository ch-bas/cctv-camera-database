"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { lintPlaceholders } = require("../scripts/lint-placeholder-values");

describe("placeholder-value lint (#494)", () => {
  it("rejects trimmed, case-insensitive placeholder strings at any depth", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-placeholders-"));
    try {
      const dir = path.join(root, "acme");
      fs.mkdirSync(dir);
      fs.writeFileSync(path.join(dir, "camera.json"), JSON.stringify({
        id: "acme-camera",
        resolution: { label: " UNKNOWN " },
        video: { streams: [{ resolution: "N/A" }] },
      }, null, 2) + "\n");

      const { errors } = lintPlaceholders({ camDir: root, silent: true, exitOnError: false });
      assert.equal(errors.length, 2);
      assert.ok(errors.some((error) => error.includes("resolution.label")));
      assert.ok(errors.some((error) => error.includes("video.streams[0].resolution")));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it("allows documented enum values and free-text fields", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-placeholders-"));
    try {
      const dir = path.join(root, "acme");
      fs.mkdirSync(dir);
      fs.writeFileSync(path.join(dir, "camera.json"), JSON.stringify({
        id: "acme-camera",
        night_vision: { type: "none" },
        ptz: { onvif_ptz: "none" },
        features: ["none"],
        release_notes: "TBD",
        community_notes: [{ note: "unknown" }],
      }, null, 2) + "\n");

      const { errors } = lintPlaceholders({ camDir: root, silent: true, exitOnError: false });
      assert.deepEqual(errors, []);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
