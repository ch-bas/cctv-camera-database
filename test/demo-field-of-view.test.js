/**
 * Tests for the field-of-view text in the offline viewer (docs/demo).
 *
 * The viewer files are plain browser scripts, so they are loaded into a vm
 * context with a minimal DOM stub.
 */
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");

function loadViewer() {
  const window = {};
  const element = { addEventListener() {} };
  const context = vm.createContext({
    window,
    document: { getElementById: () => element, addEventListener() {} },
    location: { hash: "" },
    addEventListener() {},
    console,
  });
  for (const file of ["core.js", "camera.js"]) {
    const src = fs.readFileSync(path.join(ROOT, "docs", "demo", file), "utf8");
    vm.runInContext(src, context, { filename: file });
  }
  return window.D;
}

const D = loadViewer();

describe("demo field of view", () => {
  const cases = [
    // the three forms from the schema
    ["110", "110°"],
    ["102-31", "102°–31°"],
    ["87 horizontal", "87° horizontal"],
    // other notations used in the dataset
    ["101.34 H / 54.46 V / 119.72 D", "101.34° H / 54.46° V / 119.72° D"],
    ["H110/D126/V60 (2.8mm)", "H110°/D126°/V60° (2.8mm)"],
    ["150h", "150°h"],
    ["2.3-64.7 (visible); 70x52 (thermal 9mm)", "2.3°–64.7° (visible); 70°x52° (thermal 9mm)"],
    ["pan 355 / tilt -5-50", "pan 355° / tilt -5°–50°"],
    ["54 deg (W) to 2.4 deg (T)", "54° (W) to 2.4° (T)"],
    ["110° horizontal", "110° horizontal"],
    // numbers that are not angles stay as they are
    ["114 to 32 (2.7-13.5mm)", "114° to 32° (2.7-13.5mm)"],
    ["102 to 31 horizontal (2.8 to 12mm)", "102° to 31° horizontal (2.8 to 12mm)"],
    ["105 / 87 (2.8 / 4 mm)", "105° / 87° (2.8 / 4 mm)"],
    ["2.8mm: 105 / 3.6mm: 89 / 6mm: 55", "2.8mm: 105° / 3.6mm: 89° / 6mm: 55°"],
    ["100 (H) x 55 (V) at 16:9", "100° (H) x 55° (V) at 16:9"],
    ["36 to 13.1 (ch1) / 89 (channel 2)", "36° to 13.1° (ch1) / 89° (channel 2)"],
    ["62.4-3.3 horizontal (20x optical zoom)", "62.4°–3.3° horizontal (20x optical zoom)"],
    ["45 per lens (L43); 108 (4x 1080p) ±5%", "45° per lens (L43); 108° (4x 1080p) ±5%"],
    ["varies by lens", "varies by lens"],
  ];
  for (const [raw, shown] of cases) {
    it(`shows "${raw}" as "${shown}"`, () => assert.equal(D.fovText(raw), shown));
  }

  it("returns null when the value is missing", () => {
    assert.equal(D.fovText(undefined), null);
    assert.equal(D.fovText(null), null);
    assert.equal(D.fovText(""), null);
  });

  it("is used by the spec cards and leaves the record unchanged", () => {
    const cam = { id: "x", brand: "X", model: "X", field_of_view_deg: "102-31" };
    assert.match(D.cameraSpecCards(cam), /<th scope="row">Field of view<\/th><td>102°–31°<\/td>/);
    assert.equal(cam.field_of_view_deg, "102-31");
  });
});
