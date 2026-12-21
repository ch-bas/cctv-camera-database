"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.resolve(__dirname, "..", "docs/demo/finder.js"), "utf8");

// Just enough of an element for createMultiSelect() to run without a browser.
function element(focus) {
  const classes = new Set();
  const attributes = {};
  const listeners = {};
  return {
    attributes,
    dataset: { placeholder: "All brands" },
    innerHTML: "",
    classList: {
      contains: (c) => classes.has(c),
      toggle: (c, on = !classes.has(c)) => { classes[on ? "add" : "delete"](c); },
      remove: (c) => classes.delete(c),
    },
    setAttribute: (name, value) => { attributes[name] = value; },
    addEventListener: (type, fn) => { listeners[type] = fn; },
    fire: (type, props) => listeners[type]({ preventDefault() {}, stopPropagation() {}, ...props }),
    focus() { focus.current = this; },
  };
}

// The camera finder has no build step, so run its dropdown code on its own.
function build() {
  const code = source.match(/const ms = \{\}; \/\/ id[\s\S]*?(?=function updateTrigger)/);
  assert.ok(code, "createMultiSelect() not found in finder.js");
  const focus = { current: null };
  const wrap = element(focus);
  const trigger = element(focus);
  const inside = element(focus);
  wrap.querySelector = (selector) => (selector === ".ms-trigger" ? trigger : null);
  wrap.querySelectorAll = () => [];
  wrap.contains = (el) => el === trigger || el === inside;
  const document = { querySelectorAll: () => (wrap.classList.contains("open") ? [wrap] : []) };
  const context = { $: () => wrap, document, esc: String, D: { n: String }, wrap };
  vm.runInNewContext(`${code[0]}\ncreateMultiSelect("ms-brand", [["Axis", 1]]);`, context);
  return { wrap, trigger, inside, focus, outside: element(focus), closeAll: () => vm.runInContext("closeDropdowns()", context) };
}

describe("camera finder multi-select filters (#480)", () => {
  it("links the trigger to its list and starts collapsed", () => {
    const { wrap } = build();
    assert.match(wrap.innerHTML, /aria-haspopup="true" aria-expanded="false" aria-controls="ms-brand-list"/);
    assert.match(wrap.innerHTML, /<div class="ms-dropdown" id="ms-brand-list">/);
  });

  it("keeps aria-expanded in step with the list", () => {
    const { trigger, closeAll } = build();
    trigger.fire("click");
    assert.equal(trigger.attributes["aria-expanded"], "true");
    trigger.fire("click");
    assert.equal(trigger.attributes["aria-expanded"], "false");
    trigger.fire("keydown", { key: "Enter" });
    assert.equal(trigger.attributes["aria-expanded"], "true");
    closeAll();
    assert.equal(trigger.attributes["aria-expanded"], "false");
  });

  it("closes on Escape and returns focus to the trigger", () => {
    const { wrap, trigger, focus } = build();
    trigger.fire("click");
    wrap.fire("keydown", { key: "Escape" });
    assert.equal(wrap.classList.contains("open"), false);
    assert.equal(focus.current, trigger);
  });

  it("closes when focus leaves it, not when focus moves inside", () => {
    const { wrap, trigger, inside, outside } = build();
    trigger.fire("click");
    wrap.fire("focusout", { relatedTarget: inside });
    assert.equal(wrap.classList.contains("open"), true);
    wrap.fire("focusout", { relatedTarget: outside });
    assert.equal(trigger.attributes["aria-expanded"], "false");
  });
});
