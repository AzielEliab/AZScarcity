import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { handleRequest, parseDims, TRACKER } from "../src/index.js";
import { renderHome } from "../src/home.js";
import { invariantHolds } from "../src/stats-shape.js";

const ARCHIVE = new URL("../public/azscarcity-0.1.0.tar.gz", import.meta.url);
const SIGIL = new URL("../public/sigil.png", import.meta.url);
const WRANGLER = new URL("../wrangler.toml", import.meta.url);
const HUMAN = "Mozilla/5.0 (compatible; AZScarcityPreview/0.1)";

function memoryKv() {
  const store = new Map();
  return {
    store,
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value) {
      store.set(key, String(value));
    },
    async list() {
      return {
        keys: [...store.keys()].map((name) => ({ name })),
        list_complete: true,
      };
    },
  };
}

function assetsFrom(bytes) {
  return {
    async fetch(request) {
      const path = new URL(request.url).pathname.replace(/^\//, "");
      if (path !== TRACKER.asset) return new Response("missing", { status: 404 });
      return new Response(bytes, {
        status: 200,
        headers: { "Content-Length": String(bytes.byteLength) },
      });
    },
  };
}

function installFetch() {
  const prev = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push({ url, method: init && init.method ? init.method : "GET" });
    if (url === "https://api.github.com/repos/AzielEliab/AZScarcity/releases") {
      return new Response("[]", { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url === "https://api.github.com/repos/AzielEliab/AZScarcity") {
      return new Response(JSON.stringify({
        stargazers_count: 0,
        forks_count: 0,
        subscribers_count: 0,
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.startsWith("https://aziel-runtime.vibelock.workers.dev/")) {
      return new Response(JSON.stringify({ ok: true, proxied: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    return new Response("unexpected", { status: 500 });
  };
  return {
    calls,
    restore() {
      globalThis.fetch = prev;
    },
  };
}

function request(path, { method = "GET", ua = HUMAN, body } = {}) {
  return new Request("https://azscarcity-download-tracker.vibelock.workers.dev" + path, {
    method,
    headers: ua ? { "User-Agent": ua, "Content-Type": "application/json" } : { "Content-Type": "application/json" },
    body,
  });
}

const STATS_KEYS = [
  "project",
  "total",
  "views",
  "downloads",
  "by_repo",
  "by_branch",
  "by_fork",
  "breakdown",
  "summed",
  "github",
  "views_human",
  "views_bot",
  "downloads_human",
  "downloads_bot",
  "human",
  "bot",
  "classification",
  "note",
];

test("wrangler names this worker and binds the live DOWNLOADS KV namespace", () => {
  const toml = readFileSync(WRANGLER, "utf8");
  assert.match(toml, /name = "azscarcity-download-tracker"/);
  assert.match(toml, /workers_dev = true/);
  assert.match(toml, /account_id = "ac575a9b822bea2bed97d0ab73aed238"/);
  assert.match(toml, /id = "89cc569b66254fc8af7bf4dffeba7aa5"/);
  const ids = toml.match(/[0-9a-f]{32}/g) || [];
  assert.deepEqual(ids.sort(), [
    "89cc569b66254fc8af7bf4dffeba7aa5",
    "ac575a9b822bea2bed97d0ab73aed238",
  ]);
});

test("sigil file is a PNG brand mark", () => {
  const bytes = readFileSync(SIGIL);
  assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.ok(bytes.length > 1000);
});

test("forks are allowed and a different owner is stored as a fork", () => {
  assert.equal(parseDims({ owner: "AzielEliab", repo: "AZScarcity" }).fork, "0");
  assert.equal(parseDims({ fork: "1" }).fork, "1");
  const other = parseDims({ owner: "Someone", repo: "AZScarcity", branch: "dev" });
  assert.equal(other.fork, "1");
  assert.equal(other.owner, "Someone");
  assert.equal(other.branch, "dev");
});

test("/stats matches the memory tracker shape and does not increment", async () => {
  const net = installFetch();
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(readFileSync(ARCHIVE)) };
  try {
    const first = await handleRequest(request("/stats"), env);
    assert.equal(first.status, 200);
    assert.match(first.headers.get("content-type"), /application\/json/);
    const body = await first.json();
    assert.deepEqual(Object.keys(body).sort(), [...STATS_KEYS].sort());
    assert.equal(body.project, "azscarcity");
    assert.equal(body.total, 0);
    assert.equal(body.views, 0);
    assert.equal(body.downloads, 0);
    assert.deepEqual(body.by_fork, { "0": 0, "1": 0 });
    assert.deepEqual(Object.keys(body.github).sort(), ["fetched_at", "forks", "release_download_count", "stars", "watchers"]);
    assert.equal(body.github.stars, 0);
    assert.equal(body.classification.bot_score_threshold, 30);
    assert.equal(body.views, body.views_human + body.views_bot);
    assert.equal(body.downloads, body.downloads_human + body.downloads_bot);
    assert.equal(invariantHolds(body), true);
    assert.deepEqual(body.human, { views: 0, downloads: 0 });
    assert.deepEqual(body.bot, { views: 0, downloads: 0 });
    const again = await handleRequest(request("/stats"), env);
    const second = await again.json();
    assert.equal(second.views, 0);
    assert.equal(second.downloads, 0);
  } finally {
    net.restore();
  }
});

test("/download and /go return the archive with HTTP 200 and no redirect", async () => {
  const net = installFetch();
  const bytes = readFileSync(ARCHIVE);
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(bytes) };
  try {
    for (const path of ["/download", "/go"]) {
      const res = await handleRequest(request(path), env);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get("location"), null);
      assert.equal(res.headers.get("content-type"), "application/gzip");
      assert.match(res.headers.get("content-disposition"), /attachment; filename="azscarcity-0\.1\.0\.tar\.gz"/);
      const got = Buffer.from(await res.arrayBuffer());
      assert.equal(got.equals(bytes), true);
    }
    const head = await handleRequest(request("/download", { method: "HEAD" }), env);
    assert.equal(head.status, 200);
    assert.equal(head.headers.get("location"), null);
    assert.equal(await head.text(), "");
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.downloads, 2);
    assert.equal(stats.by_repo["AzielEliab/AZScarcity"], 2);
    assert.equal(stats.by_fork["0"], 2);
    assert.equal(stats.downloads_human, 2);
    assert.equal(stats.downloads_bot, 0);
    assert.equal(invariantHolds(stats), true);
  } finally {
    net.restore();
  }
});

test("an unknown asset is not a GitHub redirect", async () => {
  const net = installFetch();
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(readFileSync(ARCHIVE)) };
  try {
    const res = await handleRequest(request("/download?asset=other.tar.gz"), env);
    assert.equal(res.status, 404);
    assert.equal(res.headers.get("location"), null);
    const body = await res.json();
    assert.equal(body.hosted, "azscarcity-0.1.0.tar.gz");
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.downloads, 0);
  } finally {
    net.restore();
  }
});

test("a fork event is counted and a bot user agent stays in the bot bucket", async () => {
  const net = installFetch();
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(readFileSync(ARCHIVE)) };
  try {
    const posted = await handleRequest(request("/event", {
      method: "POST",
      ua: "curl/8.0",
      body: JSON.stringify({ owner: "Other", repo: "AZScarcity", branch: "fork-branch", fork: true }),
    }), env);
    assert.equal(posted.status, 200);
    const event = await posted.json();
    assert.equal(event.ok, true);
    assert.equal(event.fork, "1");
    assert.equal(event.key, "azscarcity|Other|AZScarcity|fork-branch|1");
    const home = await handleRequest(request("/", { ua: "" }), env);
    assert.equal(home.status, 200);
    assert.match(home.headers.get("content-type"), /text\/html/);
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.downloads, 1);
    assert.equal(stats.by_fork["1"], 1);
    assert.equal(stats.views, 1);
    assert.equal(stats.views_human, 0);
    assert.equal(stats.views_bot, 1);
    assert.equal(stats.downloads_bot, 1);
    assert.equal(invariantHolds(stats), true);
  } finally {
    net.restore();
  }
});

test("the page stamps the sigil, AZScarcity hashtags, and About Aziel", async () => {
  const net = installFetch();
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(readFileSync(ARCHIVE)) };
  try {
    const res = await handleRequest(request("/"), env);
    const html = await res.text();
    assert.match(html, /class="everblooming-sigil"/);
    assert.match(html, /src="\/sigil.png"/);
    assert.match(html, /alt=""/);
    assert.match(html, /data-brandmark="rose-star"/);
    for (const part of ["azscarcity", "azscarcity-screen", "azscarcity-fresh", "azscarcity-units", "azscarcity-advisory", "azscarcity-honesty"]) {
      assert.match(html, new RegExp(`data-part="${part}"`));
      assert.match(html, new RegExp(`#${part}`));
    }
    assert.match(html, /id="about-aziel"/);
    assert.match(html, /About Aziel/);
    assert.match(html, /Identity <strong>Aziel Eliab<\/strong> only/);
    assert.doesNotMatch(html, /\bLIVE\b/);
    assert.doesNotMatch(html, /Live downloads/i);
    assert.equal(html.includes("deployed"), true);
    const bare = renderHome({ downloads: 0, views: 0, github: {}, breakdown: [] });
    assert.match(bare, /About Aziel/);
  } finally {
    net.restore();
  }
});

test("/v1 and /mcp do not increment and mesh GET does not enable mesh", async () => {
  const net = installFetch();
  const env = { DOWNLOADS: memoryKv(), ASSETS: assetsFrom(readFileSync(ARCHIVE)) };
  try {
    const health = await (await handleRequest(request("/v1/health"), env)).json();
    assert.equal(health.deployment_claim, "none");
    assert.equal(health.kv_increment, false);
    assert.equal(health.mesh_enabled_by_get, false);
    assert.equal(health.author, "Aziel Eliab");
    const mesh = await handleRequest(request("/v1/mesh"), env);
    assert.equal(mesh.status, 200);
    assert.equal(mesh.headers.get("X-Aziel-Door"), "proxy");
    assert.match(mesh.headers.get("X-Aziel-Door-Origin"), /\/v1\/mesh$/);
    assert.equal(net.calls.some((call) => call.url.endsWith("/v1/mesh") && call.method === "GET"), true);
    const stats = await (await handleRequest(request("/stats"), env)).json();
    assert.equal(stats.views, 0);
    assert.equal(stats.downloads, 0);
  } finally {
    net.restore();
  }
});
