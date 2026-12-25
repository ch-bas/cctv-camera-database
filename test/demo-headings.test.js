/**
 * Tests for the heading levels in the offline viewer (docs/demo).
 *
 * The viewer files are plain browser scripts, so they are loaded into a vm
 * context with a minimal DOM stub. The camera page and the quick-look drawer
 * are rendered and the heading outline is read from the HTML.
 */
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const DEMO = path.join(__dirname, "..", "docs", "demo");

function loadViewer() {
  const window = {};
  const elements = {};
  const getElementById = (id) => (elements[id] ||= {
    innerHTML: "",
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {},
    querySelector: () => null,
    querySelectorAll: () => [],
  });
  const context = vm.createContext({
    window,
    document: { getElementById, addEventListener() {} },
    location: { hash: "" },
    addEventListener() {},
    URLSearchParams,
    console,
  });
  for (const file of ["core.js", "camera.js"]) {
    vm.runInContext(fs.readFileSync(path.join(DEMO, file), "utf8"), context, { filename: file });
  }
  return { D: window.D, elements };
}

const levels = (html) => [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
function assertNoSkips(list, message) {
  list.forEach((level, i) => {
    if (i) assert.ok(level <= list[i - 1] + 1, `${message}: h${list[i - 1]} is followed by h${level}`);
  });
}

const { D, elements } = loadViewer();
const cam = {
  id: "acme-1",
  brand: "Acme",
  model: "A1",
  type: "bullet",
  sensor: '1/2.8"',
  features: ["PoE"],
  sources: ["https://example.com/a1.pdf"],
  community_notes: [{ note: "Works." }],
  video: { codecs: ["H.265"], streams: [{ name: "main", resolution: "1920x1080" }] },
  configs: { home_assistant: { integration: "onvif" }, blue_iris: { profile: "Generic" } },
};

describe("demo heading levels", () => {
  it("renders card titles as h2 by default and at the given level", () => {
    assert.match(D.card("Imaging", "x"), /<h2 class="card-title">Imaging<\/h2>/);
    assert.match(D.card("Imaging", "x", 3), /<h3 class="card-title">Imaging<\/h3>/);
  });

  it("puts the sections inside a card one level below the card title", () => {
    const outline = levels(D.cameraSpecCards(cam));
    assert.ok(outline.includes(3));
    assertNoSkips([1, ...outline], "camera page cards");
  });

  it("keeps the drawer sections below the drawer's own h2", async () => {
    D.loadRtsp = () => Promise.resolve(null);
    D.openDrawer(cam);
    await new Promise((resolve) => setImmediate(resolve));
    const outline = levels(elements["drawer-content"].innerHTML);
    assert.equal(outline[0], 2);
    assert.ok(outline.length > 4);
    assert.ok(outline.slice(1).every((l) => l > 2), `drawer outline: ${outline}`);
    assertNoSkips(outline, "drawer");
  });

  it("has no view template that goes from h1 or an empty message straight to h3", () => {
    for (const file of fs.readdirSync(DEMO).filter((f) => f.endsWith(".js"))) {
      const src = fs.readFileSync(path.join(DEMO, file), "utf8");
      assert.doesNotMatch(src, /class="(?:empty|empty-inner|card)"[^>]*>\s*<h3/, file);
    }
  });
});
