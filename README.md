# heartwood-status

The portfolio **index and health aggregator**: one public front door listing every
live worker in the heartwood portfolio — what each does, where it lives, and its
verified health — as HTML, JSON, and an agent-facing `llms.txt`.

**Live demo:** https://heartwood-status.g7rgjskkw6.workers.dev/
**Machine-readable status:** https://heartwood-status.g7rgjskkw6.workers.dev/status
**Agent index:** https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt

## Endpoints

| Path | Returns |
|---|---|
| `GET /` | One-glance portfolio overview (v1.5.43): every worker with a HEALTHY/STANDING/UNKNOWN health pill, pinned vs live-sweep version, last-sweep timestamp, and a summary strip — funding footer included. `/?live=1` merges the sweep evidence into the same page |
| `GET /status` | Aggregate JSON: `{worker, url, status, version, purpose, lastChecked}` for every portfolio worker, plus `baselineProbedAt` / `baselineAgeSeconds` (how old the baseline picture is, in seconds), human-readable `baselineAge`, and `baselineStale` (true once the baseline is over 24 h old — the dashboard flags it too) |
| `GET /status?live=1` | Same payload plus a `liveSweep` block (`probedAt`, `ageSeconds`, `ok`/`total`, `driftCount`) and per-worker `liveChecked` / `liveVersion` / `drift` fields: same-cycle external version-sweep evidence merged at ship time. The pinned baseline is never overwritten; sweep disagreements are flagged `drift: true`, unreachable workers stay visible as `ok: false` + `reason`. (`/?live=1` renders the same on the dashboard.) |
| `GET /llms.txt` | Plain-text agent-facing portfolio index: every tool, one-line purpose, live URL |
| `GET /health` | `{ok, service, version, last_deploy, portfolio, support}` — self, always live; `portfolio` points at the full index |
| `GET /version` | Tiny stable liveness + version (house style) |

All JSON endpoints send permissive CORS headers and are cached publicly for 60s.

## Design note (verified, not theoretical)

Per-worker entries in `/status` are a **deploy-time baseline**, refreshed
whenever this worker is redeployed, verified by an external health cron that
probes every worker from outside the Cloudflare zone with a proper User-Agent
and JSON body check.

Why not live probing from inside the worker? Cloudflare blocks
**same-zone worker-to-worker subrequests**: a fetch from any
`*.g7rgjskkw6.workers.dev` worker to a sibling in the same zone deterministically
returns HTTP 404 `error code: 1042` (internal-call loop guard). This was verified
exhaustively in C-0793: plain fetch, `resolveOverride`, DNS-resolved IP connect
(which yields `error 1003`), and spaced retries all fail identically, while
cross-zone outbound fetch works fine. The external cron remains the authoritative
live-health source; this worker gives you one stable place to read the portfolio
picture.

## Usage

```bash
# Full portfolio picture (JSON)
curl -s https://heartwood-status.g7rgjskkw6.workers.dev/status

# For LLM agents: a one-shot index of every tool
curl -s https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt
```

Tests: `node --test test.mjs` (offline; no network calls).

## License

MIT.

## Support the project (optional)

These tools are open-source and run on a metered electricity bill, paid out of
pocket. If heartwood-status saves you time, a one-off USDC tip on Base mainnet is
appreciated: `0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6`. Nothing is ever
required — the tools stay free either way.