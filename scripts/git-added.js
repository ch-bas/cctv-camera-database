/**
 * Shared helper for the generated `added` field (YYYY-MM-DD a source file was
 * first added to git). Used by scripts/build.js for /cameras and by
 * scripts/build-nvrs.js for /nvrs. Only the *generated* aggregates carry it —
 * never the per-record source files.
 */
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

// Repo-relative file under `dir` -> date (YYYY-MM-DD) the file was first added
// to git. Powers the `added` field injected into the *generated* aggregate for
// downstream consumers (RSS feed / "recently added" page). Returns an empty
// map — feature silently degrades — when history is unavailable or shallow;
// CI must therefore checkout with fetch-depth: 0 (see build.yml) or its
// "generated files are stale" rebuild would compute different dates.
function addedDates(dir) {
  try {
    const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: ROOT })
      .toString().trim();
    if (shallow === "true") return {};
    const out = execFileSync(
      "git",
      ["log", "--diff-filter=A", "--name-only", "--format=__%ad", "--date=short", "--", dir],
      { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }
    ).toString();
    const map = {};
    let date = null;
    for (const line of out.split("\n")) {
      if (line.startsWith("__")) date = line.slice(2).trim();
      // git log is newest-first: keep overwriting so a file re-added later
      // (e.g. after a rename) resolves to its oldest add date.
      else if (line.endsWith(".json") && date) map[line.trim()] = date;
    }
    return map;
  } catch {
    return {};
  }
}

// Fallback for files whose add is hidden behind a git rename (the bulk pass
// attributes the A to the old path): follow the file's history individually.
function addedDateFollow(file) {
  try {
    const out = execFileSync(
      "git",
      ["log", "--follow", "--diff-filter=A", "--format=%ad", "--date=short", "--", file],
      { cwd: ROOT }
    ).toString().trim().split("\n");
    return out[out.length - 1] || null; // oldest add
  } catch {
    return null;
  }
}

// Set `added` on each { file, <key> } entry, in place. Files with no history
// (uncommitted, or a shallow clone) get no `added` field.
function injectAdded(entries, dir, key) {
  const added = addedDates(dir);
  const haveHistory = Object.keys(added).length > 0;
  for (const e of entries) {
    const d = added[e.file] || (haveHistory ? addedDateFollow(e.file) : null);
    if (d) e[key].added = d;
  }
}

module.exports = { addedDates, addedDateFollow, injectAdded };
