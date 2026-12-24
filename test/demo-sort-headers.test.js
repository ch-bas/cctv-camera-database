"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.resolve(__dirname, "..", "docs/demo/finder.js"), "utf8");

// The camera finder has no build step, so run its header renderer on its own.
function renderHead(sortKey, sortDir) {
  const cols = source.match(/const COLS = \[[\s\S]*?\n\];/);
  const fn = source.match(/function renderHead\(\) \{[\s\S]*?\n\}/);
  assert.ok(cols && fn, "COLS or renderHead() not found in finder.js");
  const row = { innerHTML: "" };
  vm.runInNewContext(`${cols[0]}\n${fn[0]}\nrenderHead();`, { $: () => row, sortKey, sortDir });
  return row.innerHTML.match(/<th\b[\s\S]*?<\/th>/g);
}

describe("camera finder table header (#479)", () => {
  it("puts a button in every sortable header", () => {
    const sortable = renderHead("brand", "asc").filter((th) => th.includes("data-key="));
    assert.ok(sortable.length > 1);
    for (const th of sortable) assert.match(th, /<button type="button" class="th-sort">[^<]+</, th);
  });

  it("keeps aria-sort on the header cell and hides the arrow from screen readers", () => {
    const brand = renderHead("brand", "desc").find((th) => th.includes('data-key="brand"'));
    assert.match(brand, /^<th [^>]*aria-sort="descending"/);
    assert.match(brand, /<em class="sort-arrow" aria-hidden="true"> ↓<\/em>/);
  });
});
