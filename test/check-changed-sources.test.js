/**
 * Tests for `scripts/check-sources.js --changed`, which checks only the source
 * URLs a pull request adds or changes. A local server stands in for the vendor
 * sites and a temporary git repository for the pull request.
 */
const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { execFile, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");

const SCRIPT = path.join(__dirname, "..", "scripts", "check-sources.js");
const { robotsAllows } = require(SCRIPT);

describe("check-sources --changed", () => {
  let server, site, repo, requests;

  const git = (...args) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], {
      cwd: repo,
      encoding: "utf8",
    }).trim();
  const write = (file, ...urls) => {
    fs.mkdirSync(path.join(repo, "cameras", "acme"), { recursive: true });
    fs.writeFileSync(path.join(repo, "cameras", "acme", file), JSON.stringify({ id: file, sources: urls }));
  };
  const check = (env = {}) =>
    new Promise((resolve) => {
      requests = [];
      const options = { cwd: repo, env: { ...process.env, GITHUB_ACTIONS: "", ...env } };
      execFile(process.execPath, [SCRIPT, "--changed", "base"], options, (err, stdout, stderr) =>
        resolve({ code: err ? err.code : 0, stdout, stderr }),
      );
    });
  /** Commits `edit` on top of the base commit, as a pull request would. */
  const pullRequest = (edit) => {
    git("checkout", "-q", "-B", "pr", "base");
    edit();
    git("add", "-A");
    git("commit", "-q", "--allow-empty", "-m", "pr");
  };

  before(async () => {
    server = http.createServer((req, res) => {
      requests.push(req.url);
      const reply = (status, headers = {}, body = "") => res.writeHead(status, headers).end(body);
      if (req.url === "/robots.txt") return reply(200, {}, "User-agent: *\nDisallow: /private/\n");
      if (req.url === "/moved") return reply(301, { location: "/" });
      if (req.url === "/blocked") return reply(403);
      if (req.url.startsWith("/gone")) return reply(404);
      if (req.url === "/no-head") return reply(req.method === "HEAD" ? 404 : 200);
      return reply(200);
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    site = `http://127.0.0.1:${server.address().port}`;

    repo = fs.mkdtempSync(path.join(os.tmpdir(), "check-sources-"));
    git("init", "-q", "-b", "main");
    write("a.json", `${site}/a`, `${site}/gone-before`);
    write("b.json", `${site}/b`);
    git("add", "-A");
    git("commit", "-q", "-m", "base");
    git("tag", "base");
  });

  after(() => {
    server.close();
    fs.rmSync(repo, { recursive: true, force: true });
  });

  it("requests nothing when no source changed", async () => {
    pullRequest(() => {
      fs.writeFileSync(path.join(repo, "README.md"), "x");
      git("mv", "cameras/acme/a.json", "cameras/acme/renamed.json");
      fs.rmSync(path.join(repo, "cameras", "acme", "b.json"));
    });
    const { code, stdout } = await check();
    assert.equal(code, 0);
    assert.match(stdout, /No source URLs were added or changed/);
    assert.deepEqual(requests, []);
  });

  it("fails on a new dead URL and names the file, but ignores URLs that were there before", async () => {
    pullRequest(() => {
      write("a.json", `${site}/a`, `${site}/gone-before`, `${site}/ok`);
      write("c.json", `${site}/gone`, `${site}/moved`);
    });
    const { code, stdout } = await check();
    assert.equal(code, 1);
    assert.ok(stdout.includes(`✓ ${site}/ok`));
    assert.ok(stdout.includes(`✗ cameras/acme/c.json: ${site}/gone (404 Not Found)`));
    assert.ok(stdout.includes(`✗ cameras/acme/c.json: ${site}/moved (redirects to the homepage ${site}/)`));
    assert.match(stdout, /2 dead source URL/);
    assert.ok(!stdout.includes("gone-before") && !requests.includes("/a"));
  });

  it("asks again with GET before calling a HEAD 404 dead", async () => {
    pullRequest(() => write("c.json", `${site}/no-head`));
    const { code, stdout } = await check();
    assert.equal(code, 0);
    assert.ok(stdout.includes(`✓ ${site}/no-head`));
    assert.equal(requests.filter((url) => url === "/no-head").length, 2);
  });

  it("only warns about bot blocks, unreachable servers and pages robots.txt disallows", async () => {
    pullRequest(() => write("c.json", `${site}/blocked`, "http://127.0.0.1:1/x", `${site}/private/sheet.pdf`));
    const { code, stdout } = await check();
    assert.equal(code, 0);
    assert.ok(stdout.includes(`⚠ cameras/acme/c.json: ${site}/blocked (403 Forbidden)`));
    assert.match(stdout, /⚠ cameras\/acme\/c\.json: http:\/\/127\.0\.0\.1:1\/x/);
    assert.ok(stdout.includes(`${site}/private/sheet.pdf (not checked, robots.txt disallows it)`));
    assert.ok(!requests.includes("/private/sheet.pdf"));
    assert.equal(requests.filter((url) => url === "/robots.txt").length, 1);
  });

  it("adds annotations in GitHub Actions", async () => {
    pullRequest(() => write("c.json", `${site}/gone%20page`));
    const { stdout } = await check({ GITHUB_ACTIONS: "true" });
    assert.ok(stdout.includes(`::error file=cameras/acme/c.json::${site}/gone%2520page (404 Not Found)`));
  });

  it("fails when the base ref does not exist", async () => {
    git("tag", "-d", "base");
    const { code, stderr } = await check();
    assert.equal(code, 1);
    assert.match(stderr, /Script failed/);
  });
});

describe("robots.txt rules", () => {
  it("uses the longest match, and Allow on a tie", () => {
    const txt = "User-agent: *\nDisallow: /shop\nAllow: /shop/datasheets/ # specs\nDisallow: /*.zip$\nDisallow: /x\nAllow: /x\n";
    assert.equal(robotsAllows(txt, "/products/a"), true);
    assert.equal(robotsAllows(txt, "/shop/cart"), false);
    assert.equal(robotsAllows(txt, "/shop/datasheets/a.pdf"), true);
    assert.equal(robotsAllows(txt, "/files/a.zip"), false);
    assert.equal(robotsAllows(txt, "/files/a.zip.html"), true);
    assert.equal(robotsAllows(txt, "/x"), true);
  });

  it("prefers the group that names this checker and ignores the others", () => {
    const txt = "User-agent: otherbot\nDisallow: /\n\nUser-agent: CCTV-Database-Validator\nUser-agent: more\nDisallow: /a\n\nUser-agent: *\nDisallow: /b\n";
    assert.equal(robotsAllows(txt, "/a"), false);
    assert.equal(robotsAllows(txt, "/b"), true);
    assert.equal(robotsAllows("User-agent: *\nDisallow:\n", "/b"), true);
    assert.equal(robotsAllows("", "/b"), true);
  });
});
