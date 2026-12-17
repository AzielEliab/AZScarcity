# AZScarcity download tracker

Worker name: `azscarcity-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and this pull request do not deploy it, and the page does not claim the tracker is deployed. A deploy happens only after an explicit operator OK (Cap-7 ≠ ICANN, paid sat HELD, Remain-OFF).

Expected route after that deploy: `https://azscarcity-download-tracker.vibelock.workers.dev/`

That URL currently has no Worker routed to it. `GET /stats` there is HTTP 404 (Cloudflare error 1042) until an operator deploys this source.

`GET /download` and `GET /go` return `public/azscarcity-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). They do not redirect to GitHub. The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version.

The Worker UI stamps the everblooming sigil (rose-star brand mark) as a visual mark only. The mark file is `public/sigil.png`. It has no words. Hashtag-tagged parts are `#azscarcity`, `#azscarcity-screen`, `#azscarcity-fresh`, `#azscarcity-units`, `#azscarcity-advisory`, and `#azscarcity-honesty`. The page includes an About Aziel section. Public identity is Aziel Eliab only.

## Count

KV binding `DOWNLOADS`. The checked-in id is the live `AZSCARCITY_DOWNLOADS` namespace `89cc569b66254fc8af7bf4dffeba7aa5`. A fork that self-hosts should create its own KV namespace. Do not reuse another product's namespace.

Key layout: `azscarcity|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` and `GET /go` count a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`. Forks are always allowed. A request whose owner/repo is not `AzielEliab/AZScarcity` is stored as a fork.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run the substitution screen.

## Local

```bash
cd workers/download-tracker
npm install
npx wrangler dev
```

Open the printed local URL. `GET /download` serves the archive from `public/`. `wrangler dev` simulates `DOWNLOADS` and does not need the live namespace id.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

Author: Aziel Eliab. Apache-2.0. Forks always allowed.

## Before deploy

1. The checked-in KV namespace ID is the live `AZSCARCITY_DOWNLOADS` namespace `89cc569b66254fc8af7bf4dffeba7aa5`. A fork that self-hosts should create its own KV namespace. Do not copy another product's namespace id.
2. Confirm the account workers.dev subdomain is `vibelock`, so the route matches the URL above. `workers_dev` is true. `account_id` is `ac575a9b822bea2bed97d0ab73aed238`.
3. The optional `AZIEL_RUNTIME` service binding names the existing `aziel-runtime` Worker. If that binding is removed, `/v1/fraggate/*` and `/v1/mesh/*` still proxy with `fetch` to `AZIEL_RUNTIME_ORIGIN`. Do not create a second runtime.
4. Do not deploy from this repository's tests. An operator deploy is a separate step. This source does not create Cloudflare resources.
