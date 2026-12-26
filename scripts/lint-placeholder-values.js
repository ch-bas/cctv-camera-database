#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const CAM_DIR = path.join(__dirname, "..", "cameras");
const PLACEHOLDERS = new Set([
  "unknown", "n/a", "na", "tbd", "none", "-", "?", "null", "undefined",
]);
const FREE_TEXT_FIELDS = new Set(["features", "release_notes", "community_notes"]);
const ENUM_PATHS = new Set([
  "night_vision.type",
  "ptz.onvif_ptz",
  "home_assistant.integration",
]);

function lintPlaceholders({ camDir = CAM_DIR, silent = false, exitOnError = true } = {}) {
  const errors = [];

  function walk(value, file, id, fieldPath) {
    if (typeof value === "string") {
      const normalized = value.trim().toLowerCase();
      if (
        PLACEHOLDERS.has(normalized) &&
        !Array.from(FREE_TEXT_FIELDS).some((field) => fieldPath === field || fieldPath.startsWith(field + ".") || fieldPath.startsWith(field + "[")) &&
        !ENUM_PATHS.has(fieldPath)
      ) {
        errors.push(`${file}: ${fieldPath} has placeholder value ${JSON.stringify(value)}.`);
      }
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, file, id, `${fieldPath}[${index}]`));
      return;
    }

    if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        walk(child, file, id, fieldPath ? `${fieldPath}.${key}` : key);
      }
    }
  }

  for (const brand of fs.readdirSync(camDir)) {
    const brandDir = path.join(camDir, brand);
    if (!fs.statSync(brandDir).isDirectory()) continue;

    for (const name of fs.readdirSync(brandDir).filter((entry) => entry.endsWith(".json"))) {
      const file = path.join(brandDir, name);
      let camera;
      try {
        camera = JSON.parse(fs.readFileSync(file, "utf8"));
      } catch {
        continue; // JSON syntax errors are reported by the existing build/lint checks.
      }
      walk(camera, file, camera.id || file, "");
    }
  }

  if (!silent) {
    if (errors.length) {
      console.error(`\n✗ ${errors.length} placeholder value error(s):`);
      for (const error of errors) console.error(`   • ${error}`);
      console.error("\nPlaceholder-value lint FAILED.");
    } else {
      console.log("✓ Placeholder-value lint passed.");
    }
  }

  if (errors.length && exitOnError) process.exitCode = 1;
  return { errors };
}

if (require.main === module) lintPlaceholders();
module.exports = { lintPlaceholders };
