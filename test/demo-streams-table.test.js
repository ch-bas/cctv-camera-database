"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

// Loads the offline viewer's scripts the way demo.html does, with just enough DOM to run.
function loadViewer() {
  const element = { addEventListener() {} };
  const window = {};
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
const DASH = '<span class="dim">—</span>';
const rowsOf = (html) => html.match(/<tr><td>.*?<\/tr>/g) || [];

describe("demo Streams table", () => {
  it("shows a dimmed dash for placeholder and missing stream values", () => {
    const html = D.streamsTable({
      video: {
        streams: [
          { name: "main", resolution: "3840x2160", fps: 25, codec: "H.265" },
          { name: "sub", resolution: "unknown", fps: "unknown", codec: "Unknown" },
          { name: "third" },
        ],
      },
    });
    const rows = rowsOf(html);
    assert.equal(rows.length, 3, "every stream keeps its row");
    assert.equal(rows[0], "<tr><td>main</td><td>3840×2160</td><td>25</td><td>H.265</td></tr>");
    assert.equal(rows[1], `<tr><td>sub</td><td>${DASH}</td><td>${DASH}</td><td>${DASH}</td></tr>`);
    assert.equal(rows[2], `<tr><td>third</td><td>${DASH}</td><td>${DASH}</td><td>${DASH}</td></tr>`);
    assert.doesNotMatch(html, /unknown/i);
  });

  it("does not print the word unknown for reolink-rlc-810a", () => {
    const cam = JSON.parse(fs.readFileSync(path.join(ROOT, "cameras", "reolink", "rlc-810a.json"), "utf8"));
    assert.doesNotMatch(D.streamsTable(cam), /unknown/i);
  });
});
