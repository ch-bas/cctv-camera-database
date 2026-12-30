/**
 * Tests for the download progress in the offline viewer (docs/demo/core.js).
 *
 * core.js is a plain browser script, so it is loaded into a vm context with a
 * minimal DOM stub and Node's own fetch classes.
 */
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const window = {};
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "..", "docs", "demo", "core.js"), "utf8"),
  vm.createContext({ window, document: { addEventListener() {} }, Response, ReadableStream, console }),
  { filename: "core.js" },
);
const D = window.D;

const DATA = { cameras: [{ id: "a", model: "Zażółć °" }, { id: "b", model: "B" }] };
const BYTES = new TextEncoder().encode(JSON.stringify(DATA));

/** A response whose body arrives in small chunks (which also split characters). */
function respond(headers, { failAfter = Infinity } = {}) {
  let at = 0;
  const body = new ReadableStream({
    pull(controller) {
      if (at >= failAfter) return controller.error(new TypeError("network error"));
      if (at >= BYTES.length) return controller.close();
      controller.enqueue(BYTES.slice(at, at + 7));
      at += 7;
    },
  });
  return new Response(body, { headers });
}
async function read(res) {
  const calls = [];
  const data = await D.readJson(res, (received, total) => calls.push([received, total]));
  return { data, calls };
}

describe("demo load progress", () => {
  it("reports received and total bytes when Content-Length is known", async () => {
    const { data, calls } = await read(respond({ "Content-Length": String(BYTES.length) }));
    assert.deepEqual(data, DATA);
    assert.ok(calls.length > 2);
    assert.ok(calls.every(([, total]) => total === BYTES.length));
    assert.deepEqual(calls.at(-1), [BYTES.length, BYTES.length]);
  });

  it("reports no total without Content-Length", async () => {
    const { data, calls } = await read(respond({}));
    assert.deepEqual(data, DATA);
    assert.ok(calls.every(([, total]) => total === null));
    assert.equal(calls.at(-1)[0], BYTES.length);
  });

  it("ignores the Content-Length of a compressed response", async () => {
    const { data, calls } = await read(respond({ "Content-Length": "20", "Content-Encoding": "gzip" }));
    assert.deepEqual(data, DATA);
    assert.ok(calls.every(([, total]) => total === null));
  });

  it("drops the total once more bytes arrive than Content-Length announced", async () => {
    const { data, calls } = await read(respond({ "Content-Length": "20" }));
    assert.deepEqual(data, DATA);
    assert.deepEqual(calls.slice(0, 3), [[7, 20], [14, 20], [21, null]]);
    assert.ok(calls.slice(2).every(([, total]) => total === null));
  });

  it("falls back to response.json() when the body cannot be streamed", async () => {
    const { data, calls } = await read({ body: null, json: async () => DATA });
    assert.equal(data, DATA);
    assert.equal(calls.length, 0);
  });

  it("rejects when the connection breaks or the JSON is invalid", async () => {
    await assert.rejects(read(respond({}, { failAfter: 14 })), /network error/);
    await assert.rejects(read(new Response("not json")), { name: "SyntaxError" });
  });

  it("formats a percentage with a total and megabytes without one", () => {
    const MB = 1048576;
    assert.equal(D.progressText(30 * MB, 75 * MB), "40% (30.0 of 75.0 MB)");
    assert.equal(D.progressText(75 * MB, 75 * MB), "100% (75.0 of 75.0 MB)");
    assert.equal(D.progressText(12.5 * MB, null), "12.5 MB downloaded");
  });
});
