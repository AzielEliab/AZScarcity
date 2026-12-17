/**
 * AZScarcity download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * The everblooming sigil is the rose-star brand mark, visual only.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "azscarcity";
export const HOST = "https://azscarcity-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZScarcity";
export const DEFAULT_ASSET = "azscarcity-0.1.0.tar.gz";
export const DESCRIPTION =
  "Screen whether a substitution hint is fresh and dimensionally comparable. Positive results are advisory only.";

export const HASHTAGS = Object.freeze([
  { part: "azscarcity", href: "#azscarcity" },
  { part: "azscarcity-screen", href: "#azscarcity-screen" },
  { part: "azscarcity-fresh", href: "#azscarcity-fresh" },
  { part: "azscarcity-units", href: "#azscarcity-units" },
  { part: "azscarcity-advisory", href: "#azscarcity-advisory" },
  { part: "azscarcity-honesty", href: "#azscarcity-honesty" },
]);

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
  },
};

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const PERSON = "https://www.azieleliab.com/#aziel";
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZScarcity 0.1.0 [Software]. Apache-2.0. https://github.com/AzielEliab/AZScarcity";

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root { color-scheme: dark light; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: ${d.bg}; color: ${d.ink}; }
    a { color: inherit; }
    .wrap { max-width: 44rem; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    h1 { font-size: 2.4rem; margin: 0 0 0.5rem; }
    .lede { color: ${d.muted}; font-size: 1.1rem; line-height: 1.45; }
    .dl { display: inline-block; margin: 1rem 0; padding: 0.75rem 1.2rem; background: ${d.btnBg}; color: ${d.btnInk}; text-decoration: none; border-radius: 0.4rem; font-weight: 700; }
    .section { margin-top: 2rem; padding: 1rem 1.1rem; background: ${d.card}; border: 1px solid ${d.line}; border-radius: 0.6rem; }
    .quiet, .os { color: ${d.muted}; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 1rem; top: 1rem; background: ${d.btnBg}; color: ${d.btnInk}; padding: 0.4rem 0.6rem; }
    a:focus-visible, .dl:focus-visible { outline: 3px solid ${d.focus}; outline-offset: 3px; }
    pre { overflow: auto; padding: 0.8rem; background: ${d.bg}; border-radius: 0.4rem; }
    .brandrow { display: flex; align-items: center; margin: 0 0 0.75rem; }
    .everblooming-sigil { width: 40px; height: 40px; border-radius: 10px; object-fit: cover; display: block; }
    .hashtag { color: ${d.focus}; font-weight: 650; letter-spacing: 0.01em; }
    .launch-chips { display: flex; flex-wrap: wrap; gap: 0.35rem 0.75rem; margin: 0.35rem 0 0; padding: 0; }
    .launch-chips a { text-decoration: none; }
    @media (prefers-color-scheme: light) {
      body { background: ${l.bg}; color: ${l.ink}; }
      .lede, .quiet, .os { color: ${l.muted}; }
      .dl { background: ${l.btnBg}; color: ${l.btnInk}; }
      .section { background: ${l.card}; border-color: ${l.line}; }
      pre { background: ${l.bg}; }
      a:focus-visible, .dl:focus-visible { outline-color: ${l.focus}; }
      .hashtag { color: ${l.focus}; }
    }
  `;
}

function hashtagChip(part, href) {
  return `<a href="${href}"><span class="hashtag" data-part="${part}">#${part}</span></a>`;
}

export function citePayload() {
  return {
    author: AUTHOR,
    title: "AZScarcity",
    spec: "azscarcity-0.1.0",
    version: VERSION,
    homepage: HOST + "/",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    advisory_only: true,
    authorizes_action: false,
    deployment_claim: "none",
    hashtags: HASHTAGS.map((item) => "#" + item.part),
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. Identity is Aziel Eliab only. Forks are always allowed. A passing screen is manual_review_only. This repository does not claim the tracker is deployed.",
  };
}

function sitemapXml() {
  const paths = ["/", "/download", "/stats", "/install.sh", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${HOST}/sitemap.xml
`;
}

function llmsTxt() {
  return `# AZScarcity

Author: Aziel Eliab
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Local: npm test && npm run preview -- fixtures/example.json
Counts: project|owner|repo|branch|fork. /v1 and /mcp do not increment.
Screen: fresh and dimensionally comparable. Passing result is manual_review_only.
Hashtags: ${HASHTAGS.map((item) => "#" + item.part).join(" ")}
Identity: Aziel Eliab only
License: Apache-2.0
Forks: always allowed
DOI: none invented.
Deployment claim: none. This repository does not deploy the tracker.
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  if (url.pathname === "/cite.json") {
    return new Response(JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  return null;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((b) => `<li><code>${escapeHtml(b.owner)}/${escapeHtml(b.repo)}</code> branch <code>${escapeHtml(b.branch)}</code> fork=${escapeHtml(b.fork)} → ${escapeHtml(b.count)}</li>`)
    .join("");
}

function aboutAziel() {
  return `<section class="section" id="about-aziel" aria-labelledby="about-aziel-heading">
        <h2 id="about-aziel-heading">About Aziel <span class="hashtag" data-part="about-aziel">#about-aziel</span></h2>
        <p>You do not get to know me. You get to understand the work. The public identity is the published work.</p>
        <p>Person <code>@id</code> <a href="${PERSON}">${PERSON}</a>. Identity <strong>${AUTHOR}</strong> only. Also known as Aziel Elroi Eliab (alternateName only). GodLock is a product name.</p>
        <h3>Goals</h3>
        <ul>
          <li>Understand the work, not the person.</li>
          <li>Build receipt-first, local-first software and public MASTER records.</li>
          <li>Keep looking. A finished object is an excuse to stop.</li>
        </ul>
        <h3>Philosophy</h3>
        <ul>
          <li>Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.</li>
          <li>A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.</li>
          <li>I am not withholding a life. I am refusing to let a life become the proof.</li>
        </ul>
        <h3>Mission</h3>
        <ul>
          <li>You do not get to know me. You get to understand the work.</li>
          <li>I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.</li>
          <li>If the work holds, the name was only a handle on the door.</li>
        </ul>
        <h3>Status</h3>
        <ul>
          <li>Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.</li>
          <li>Person @id is locked at ${PERSON}.</li>
          <li>Residual uncertainty stays. Do not flatten scores into certainty.</li>
        </ul>
        <p class="quiet">Published machine / Person surfaces only: <a href="https://www.azieleliab.com/about">/about</a> · <a href="https://www.azieleliab.com/llms.txt">/llms.txt</a> · <a href="https://www.azieleliab.com/person.jsonld">/person.jsonld</a>.</p>
      </section>`;
}

export function renderHome(stats) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const gh = stats.github || {};
  const chips = HASHTAGS.map((item) => hashtagChip(item.part, item.href)).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AZScarcity</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)}">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${HOST}/">
<link rel="icon" href="/sigil.png" type="image/png">
<meta property="og:title" content="AZScarcity">
<meta property="og:description" content="${escapeHtml(DESCRIPTION)}">
<meta property="og:url" content="${HOST}/">
<meta property="og:image" content="${HOST}/sigil.png">
<style>${css()}</style>
</head>
<body>
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    <header class="hero">
      <div class="brandrow"><img class="everblooming-sigil" src="/sigil.png" width="40" height="40" alt="" decoding="async" data-brandmark="rose-star"></div>
      <h1 id="azscarcity">AZScarcity <span class="hashtag" data-part="azscarcity">#azscarcity</span></h1>
      <p class="lede">${escapeHtml(DESCRIPTION)}</p>
      <p class="launch-chips" data-launch-slug="azscarcity">${chips}</p>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. One source archive, version ${VERSION}. No packages to install.</p>
    </header>
    <main>
      <section class="section" id="azscarcity-screen" aria-labelledby="screen-heading">
        <h2 id="screen-heading">Screen <span class="hashtag" data-part="azscarcity-screen">#azscarcity-screen</span></h2>
        <p>Screen whether a substitution hint is fresh and dimensionally comparable. The library compares one required item with one candidate. Unknown fields, bad types, and out-of-policy sizes or ids are rejected.</p>
      </section>
      <section class="section" id="azscarcity-fresh" aria-labelledby="fresh-heading">
        <h2 id="fresh-heading">Freshness <span class="hashtag" data-part="azscarcity-fresh">#azscarcity-fresh</span></h2>
        <p><code>now</code>, <code>observedAt</code>, and <code>maxAge</code> are fixture-supplied Unix seconds. They are not trusted timestamps. A hint observed after now, or at least maxAge seconds old, returns <code>stale_observation</code>.</p>
      </section>
      <section class="section" id="azscarcity-units" aria-labelledby="units-heading">
        <h2 id="units-heading">Units <span class="hashtag" data-part="azscarcity-units">#azscarcity-units</span></h2>
        <p><code>requiredUnit</code> must equal <code>candidateUnit</code>, and the item id must differ from the candidate id. Otherwise the screen returns <code>not_comparable</code>.</p>
      </section>
      <section class="section" id="azscarcity-advisory" aria-labelledby="advisory-heading">
        <h2 id="advisory-heading">Advisory <span class="hashtag" data-part="azscarcity-advisory">#azscarcity-advisory</span></h2>
        <p>A passing screen returns <code>manual_review_only</code>. Positive results are advisory. The library does not place an order, copy a catalog, or mint a receipt.</p>
      </section>
      <section class="section" id="azscarcity-honesty" aria-labelledby="honesty-heading">
        <h2 id="honesty-heading">Honesty <span class="hashtag" data-part="azscarcity-honesty">#azscarcity-honesty</span></h2>
        <p>Starter, version ${VERSION}. Corpus owns source catalogs. Trades Runtime owns trade workflows. This Worker counts a download and serves <code>${escapeHtml(DEFAULT_ASSET)}</code> with HTTP 200. It does not run the screen. This page does not claim the tracker is deployed. Counts show up on this Worker only after an operator deploys it. The checked-in KV namespace ID is live. A fork that self-hosts should create its own KV namespace.</p>
      </section>
      <section class="section" aria-labelledby="count-heading">
        <h2 id="count-heading">Counted downloads</h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} on this Worker, summed across branches and forks. Views ${escapeHtml(views)}.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
      ${aboutAziel()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZScarcity ${VERSION}</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/stats">Stats</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a> · <a href="#about-aziel">About Aziel</a></p>
    </footer>
  </div>
</body>
</html>
`;
}
