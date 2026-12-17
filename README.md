# AZScarcity

Screen whether a substitution hint is fresh and dimensionally comparable.

Starter, not deployed. Node 20+, offline, no packages to install. Run `npm test` and `npm run preview -- fixtures/example.json`. All times are fixture-supplied Unix seconds; they are not trusted timestamps. Positive results are advisory only. No production credentials, network, writes, or receipts. See [GROK_HANDOFF.md](GROK_HANDOFF.md).

## Download tracker

`workers/download-tracker` is the counted-download Worker source (`azscarcity-download-tracker`). It is not deployed. `GET /download` and `GET /go` serve `azscarcity-0.1.0.tar.gz` with HTTP 200. Create a new KV namespace titled `AZSCARCITY_DOWNLOADS` and replace the all-zero placeholder id before any deploy. See [workers/download-tracker/README.md](workers/download-tracker/README.md).
