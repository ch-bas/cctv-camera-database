#!/usr/bin/env node
/**
 * Probes every URL in each camera's `sources` field and reports dead / moved
 * links, so we can catch source rot (vendor site redesigns, archived spec
 * sheets, changed CDN paths). Tries a lightweight HEAD first, falling back to a
 * stream-cancelled GET for servers that block HEAD. Exits non-zero if any
 * source is unreachable. Read-only — never modifies the dataset.
 *
 * Usage:
 *   node scripts/check-sources.js            # check every brand
 *   node scripts/check-sources.js hikvision  # scope to a brand folder
 *   node scripts/check-sources.js "reolink/*823*"  # glob by path
 *   node scripts/check-sources.js --changed main   # only URLs added or changed since `main`
 *
 * Run weekly in CI via .github/workflows/check-sources.yml (results land in a
 * self-updating tracking issue). Pull requests run the `--changed` mode in
 * .github/workflows/build.yml.
 */
const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const path = require('node:path');

const TIMEOUT_MS = 8000;
const BATCH_SIZE = 5; // Concurrency per vendor batch
const CHANGED_BATCH_SIZE = 2; // Concurrency of the `--changed` mode
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) CCTV-Database-Validator/1.0';
const ROBOTS_NAME = 'cctv-database-validator'; // Our name in robots.txt, lowercase

/**
 * Simple glob matcher to convert patterns like "reolink/*823*" into RegExp.
 */
function compilePattern(pattern) {
  if (!pattern) return null;
  // Normalize path separators
  const normalized = pattern.replace(/\\/g, '/');
  
  // Convert standard glob wildcards (* and ?) into regex equivalents
  const regexString = '^' + normalized
    .replace(/[.+^${}()|[\]\\]/g, '\\$&') // escape special regex chars (except * and ?)
    .replace(/\*/g, '.*')
    .replace(/\?/g, '.') + '$';

  return new RegExp(regexString, 'i');
}

/**
 * Recursively scans directory for camera JSON files.
 */
async function findJsonFiles(dir, baseDir = dir) {
  let results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(await findJsonFiles(fullPath, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      // Calculate relative path for easy pattern matching (e.g., "reolink/rlc-823a.json")
      const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      results.push({ fullPath, relativePath });
    }
  }
  return results;
}

/**
 * Detects the "silent rot" mode the weekly cron exists to catch: a deep
 * datasheet/product URL that 301s to the site root (vendor homepage). Benign
 * redirects that preserve the path (http→https, www, trailing slash) are NOT
 * flagged — only a real path collapsing to "/".
 */
function redirectedToHome(originalUrl, finalUrl, redirected) {
  if (!redirected || !finalUrl) return false;
  try {
    const o = new URL(originalUrl);
    const f = new URL(finalUrl);
    const oPath = o.pathname.replace(/\/+$/, '');
    const fPath = f.pathname.replace(/\/+$/, '');
    return oPath.length > 0 && fPath === '';
  } catch {
    return false;
  }
}

/**
 * Checks if a URL is accessible using HEAD with a GET fallback.
 */
async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const headers = { 'User-Agent': USER_AGENT };

  try {
    let response = await fetch(url, {
      method: 'HEAD',
      headers,
      signal: controller.signal,
      redirect: 'follow',
    });

    // Some servers answer 404 to HEAD for a page that GET serves, so any
    // failure is retried with GET before the URL counts as dead.
    if (!response.ok) {
      const getController = new AbortController();
      const getTimer = setTimeout(() => getController.abort(), TIMEOUT_MS);

      try {
        response = await fetch(url, {
          method: 'GET',
          headers,
          signal: getController.signal,
          redirect: 'follow',
        });
        
        if (response.body) {
          await response.body.cancel();
        }
      } finally {
        clearTimeout(getTimer);
      }
    }

    return {
      url,
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      moved: redirectedToHome(url, response.url, response.redirected),
      finalUrl: response.url,
    };
  } catch (err) {
    // Node's fetch masks the real problem as a bare "fetch failed"; the actual
    // DNS/TLS/connection error lives on err.cause — surface it.
    const cause = err.cause && (err.cause.code || err.cause.message);
    return {
      url,
      ok: false,
      status: 0,
      error: err.name === 'AbortError' ? 'Timeout' : cause ? `${err.message} (${cause})` : err.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * True only when a failure proves the URL is gone: 404/410, a redirect to the
 * homepage, or a domain that no longer resolves. 401/403/405/429, 5xx, timeouts
 * and TLS errors usually mean a vendor blocks bots or was briefly down, so they
 * are counted separately and never reported as dead.
 */
function isDead(res) {
  if (res.moved) return true;
  if (res.status === 404 || res.status === 410) return true;
  return res.status === 0 && /ENOTFOUND/.test(res.error || '');
}

async function processInBatches(items, batchSize, fn) {
  const results = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const chunkResults = await Promise.all(chunk.map(fn));
    results.push(...chunkResults);
  }
  return results;
}

/**
 * Whether robots.txt lets us fetch this path (RFC 9309): the group that names
 * us, or else `*`; in it the longest matching rule, and `Allow` on a tie.
 */
function robotsAllows(robotsTxt, urlPath) {
  const groups = new Map(); // agent name -> its rules
  let agents = [];
  let inRules = false;
  for (const line of robotsTxt.split(/\r?\n/)) {
    const match = line.replace(/#.*/, '').match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i);
    if (!match) continue;
    const key = match[1].toLowerCase();
    if (key === 'user-agent') {
      if (inRules) agents = [];
      inRules = false;
      agents.push(match[2].toLowerCase());
      if (!groups.has(agents.at(-1))) groups.set(agents.at(-1), []);
    } else {
      inRules = true;
      if (match[2]) for (const agent of agents) groups.get(agent).push({ allow: key === 'allow', pattern: match[2] });
    }
  }

  let best = { allow: true, pattern: '' };
  for (const rule of groups.get(ROBOTS_NAME) || groups.get('*') || []) {
    const prefix = rule.pattern.replace(/\$$/, '').replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    if (!new RegExp(`^${prefix}${rule.pattern.endsWith('$') ? '$' : ''}`).test(urlPath)) continue;
    const longer = rule.pattern.length - best.pattern.length;
    if (longer > 0 || (longer === 0 && rule.allow)) best = rule;
  }
  return best.allow;
}

/** Text of a site's robots.txt, or '' when there is none or it can't be read. */
async function fetchRobots(origin) {
  try {
    const response = await fetch(`${origin}/robots.txt`, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? await response.text() : '';
  } catch {
    return '';
  }
}

/**
 * Source URLs that the camera files changed since `base` have now and did not
 * have before, as [{ file, url }]. A URL that only moved to another changed
 * file (a renamed record) is not new.
 */
function changedSources(base, cwd) {
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
  const urlsAt = (ref, file) => {
    try {
      const { sources } = JSON.parse(git('show', `${ref}:${file}`));
      return Array.isArray(sources) ? sources.filter((url) => typeof url === 'string') : [];
    } catch {
      return []; // Invalid JSON is reported by build.js
    }
  };

  const fork = git('merge-base', base, 'HEAD').trim();
  const changes = git('diff', '--name-status', '--no-renames', '-z', fork, 'HEAD', '--', 'cameras').split('\0');
  const known = new Set();
  const current = [];
  for (let i = 0; i + 1 < changes.length; i += 2) {
    const [status, file] = [changes[i], changes[i + 1]];
    if (!file.endsWith('.json')) continue;
    if (status !== 'A') for (const url of urlsAt(fork, file)) known.add(url);
    if (status !== 'D') for (const url of urlsAt('HEAD', file)) current.push({ file, url });
  }
  return current.filter(({ url }) => !known.has(url));
}

/** Checks the URLs of `changedSources` and returns the exit status. */
async function runChanged(base, cwd = process.cwd()) {
  const changed = changedSources(base, cwd);
  const filesByUrl = new Map();
  for (const { file, url } of changed) filesByUrl.set(url, [...(filesByUrl.get(url) || []), file]);
  if (filesByUrl.size === 0) {
    console.log('No source URLs were added or changed.');
    return 0;
  }

  console.log(`Checking ${filesByUrl.size} added or changed source URL(s):`);
  const robots = new Map(); // origin -> promise of its robots.txt
  const results = await processInBatches([...filesByUrl.keys()], CHANGED_BATCH_SIZE, async (url) => {
    if (!URL.canParse(url)) return { url, ok: false, status: 0, error: 'Invalid URL' };
    const { origin, pathname, search } = new URL(url);
    if (!robots.has(origin)) robots.set(origin, fetchRobots(origin));
    if (!robotsAllows(await robots.get(origin), pathname + search)) {
      return { url, ok: false, status: 0, error: 'not checked, robots.txt disallows it' };
    }
    return checkUrl(url);
  });

  // In GitHub Actions, also show each finding on the file in the pull request.
  const report = (level, file, text) => {
    console.log(`${level === 'error' ? '✗' : '⚠'} ${file}: ${text}`);
    if (process.env.GITHUB_ACTIONS === 'true') console.log(`::${level} file=${file}::${text.replace(/%/g, '%25')}`);
  };
  let dead = 0;
  for (const res of results) {
    const gone = isDead(res) || res.error === 'Invalid URL';
    if (res.ok && !gone) {
      console.log(`✓ ${res.url}`);
      continue;
    }
    if (gone) dead++;
    const reason = res.moved
      ? `redirects to the homepage ${res.finalUrl}`
      : res.error || `${res.status} ${res.statusText}`.trim();
    for (const file of filesByUrl.get(res.url)) report(gone ? 'error' : 'warning', file, `${res.url} (${reason})`);
  }
  console.log(dead ? `\n❌ ${dead} dead source URL(s).` : '\n🎉 No dead source URLs found.');
  return dead ? 1 : 0;
}

async function run() {
  const relativeTargetDir = path.join('.', 'cameras');
  const targetDir = path.resolve(relativeTargetDir);
  const userFilter = process.argv[2]; // Capture command line argument
  const filterRegex = compilePattern(userFilter);

  console.log(`Scanning database folder: ${relativeTargetDir}`);
  if (userFilter) {
    console.log(`Applying filter pattern: "${userFilter}"`);
  }

  const files = await findJsonFiles(targetDir);
  
  // Filter files based on vendor folder / filename match
  const matchedFiles = files.filter((f) => {
    if (!filterRegex) return true;
    const vendorDir = f.relativePath.split('/')[0];
    return filterRegex.test(f.relativePath) || filterRegex.test(vendorDir);
  });

  if (matchedFiles.length === 0) {
    // A filter that matches nothing is almost always a typo'd brand/path; exit
    // non-zero so it can't pass CI having silently checked nothing.
    console.log('\n❌ No camera files matched your search filter.');
    process.exit(userFilter ? 1 : 0);
  }

  // Group matched files by Brand / Vendor folder name
  const vendorGroups = new Map();

  for (const file of matchedFiles) {
    const parts = file.relativePath.split('/');
    const brand = parts.length > 1 ? parts[0] : 'Root';

    if (!vendorGroups.has(brand)) {
      vendorGroups.set(brand, []);
    }

    try {
      const content = await fs.readFile(file.fullPath, 'utf8');
      const json = JSON.parse(content);
      const entries = Array.isArray(json) ? json : [json];

      for (const entry of entries) {
        if (Array.isArray(entry.sources) && entry.sources.length > 0) {
          vendorGroups.get(brand).push({
            file: file.relativePath,
            id: entry.id || entry.model || file.relativePath,
            sources: entry.sources,
          });
        }
      }
    } catch (e) {
      console.warn(`Warning: Failed to parse ${file.relativePath}: ${e.message}`);
    }
  }

  console.log(`Matched ${matchedFiles.length} file(s) across ${vendorGroups.size} brand(s).\n`);

  const deadUrlsReport = [];
  const blockedByHost = new Map();

  // Helper function to check a URL list and stream output
  async function checkUrlGroup(urls, urlToEntriesMap, label) {
    if (urls.length === 0) return;

    console.log(`  📄 ${label} (${urls.length}):`);
    process.stdout.write('     ');

    const results = await processInBatches(urls, BATCH_SIZE, async (url) => {
      const res = await checkUrl(url);
      if (res.moved) {
        process.stdout.write('↷ '); // reachable, but redirected to homepage (rot)
      } else if (res.ok) {
        process.stdout.write('✓ ');
      } else {
        process.stdout.write('✗ ');
      }
      return res;
    });

    process.stdout.write('\n\n');

    for (const res of results) {
      if (!res.ok && !isDead(res)) {
        const host = new URL(res.url).host;
        blockedByHost.set(host, (blockedByHost.get(host) || 0) + 1);
      } else if (!res.ok || res.moved) {
        deadUrlsReport.push({
          url: res.url,
          status: res.moved ? `${res.status} → homepage` : res.status,
          error: res.moved
            ? `redirects to site root (${res.finalUrl}) — datasheet likely moved/removed`
            : res.error || res.statusText,
          usedIn: urlToEntriesMap.get(res.url),
        });
      }
    }
  }

  // Process brand by brand
  for (const [brand, entries] of vendorGroups.entries()) {
    const urlToEntriesMap = new Map();
    for (const item of entries) {
      for (const url of item.sources) {
        if (!urlToEntriesMap.has(url)) {
          urlToEntriesMap.set(url, []);
        }
        urlToEntriesMap.get(url).push(item.id);
      }
    }

    const allUrls = Array.from(urlToEntriesMap.keys());
    if (allUrls.length === 0) continue;

    // Split URLs into PDFs vs Non-PDFs
    const pdfUrls = [];
    const otherUrls = [];

    for (const url of allUrls) {
      // Strips query strings/anchors (e.g., .pdf?v=1.2) before checking extension
      const cleanUrl = url.split('?')[0].split('#')[0];
      if (cleanUrl.toLowerCase().endsWith('.pdf')) {
        pdfUrls.push(url);
      } else {
        otherUrls.push(url);
      }
    }

    console.log(`📦 Brand: ${brand} (${allUrls.length} total unique sources)`);

    // Process PDF and Web Page batches separately
    await checkUrlGroup(pdfUrls, urlToEntriesMap, 'PDF Documents');
    await checkUrlGroup(otherUrls, urlToEntriesMap, 'Web Pages & Other');
  }

  // Final summary
  console.log('--- VALIDATION REPORT ---');
  const blockedTotal = [...blockedByHost.values()].reduce((sum, n) => sum + n, 0);
  if (blockedTotal > 0) {
    const topHosts = [...blockedByHost.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([host, n]) => `${host} (${n})`)
      .join(', ');
    console.log(`⚠️  ${blockedTotal} URL(s) could not be checked (bot block, timeout or server error); not counted as dead.`);
    console.log(`   Top hosts: ${topHosts}\n`);
  }

  if (deadUrlsReport.length === 0) {
    console.log('🎉 No dead source URLs found.');
    process.exit(0);
  }

  console.log(`❌ Found ${deadUrlsReport.length} dead source URL(s):\n`);
  for (const item of deadUrlsReport) {
    console.log(`URL: ${item.url}`);
    console.log(`  Reason : Status ${item.status || 'ERROR'} (${item.error})`);
    console.log(`  Used in: ${item.usedIn.join(', ')}`);
    console.log('---');
  }

  process.exit(1);
}

async function main() {
  if (process.argv[2] !== '--changed') return run();
  if (!process.argv[3]) throw new Error('Usage: check-sources.js --changed <base ref>');
  process.exitCode = await runChanged(process.argv[3]);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Script failed:', err);
    process.exit(1);
  });
}

module.exports = { robotsAllows };