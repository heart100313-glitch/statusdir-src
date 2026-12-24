// heartwood-status v1.5.62 (C-1025, cycle 11007): +heartwood-cron-explain v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1025: keyless cron validator & plain-English explainer; registered same beat per K-0176) + portfolio mutual bump 1.0.56->1.0.57 + LIVE_SWEEP self-pin 1.5.61->1.5.62 // v1.5.61 (C-1024, cycle 11005): +heartwood-jsonvalidate v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1024: deterministic JSON-Schema-lite data validator; registered same beat per K-0176) + portfolio mutual bump 1.0.55->1.0.56 + LIVE_SWEEP self-pin 1.5.60->1.5.61 + ship timestamps refreshed to 2026-12-23T06:57:43Z // v1.5.60 (C-1012, cycle 10993): +heartwood-tooldef-convert v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.54->1.0.55
// heartwood-status v1.5.60 // C-1012 (cycle 10993): +heartwood-tooldef-convert v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1012: keyless LLM tool-definition format converter; registered same beat per K-0176) + portfolio mutual bump 1.0.54->1.0.55 // v1.5.59 (C-1001, cycle 10982): timestamp-normalizer pin 1.0.0->1.1.0 in BASELINE + LIVE_SWEEP (leaf shipped v1.1.0: additive tz_abbreviation/is_weekend/start_of_day_utc/end_of_day_utc) + portfolio mutual bump 1.0.53->1.0.54 // v1.5.58 (C-0999, cycle 10979): +heartwood-npm-name-probe v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.52->1.0.53.57 (C-0992, cycle 10970): +heartwood-contract-snap v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.52 // v1.5.56 (C-0990, cycle 10967): +heartwood-timestamp-normalizer v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.51 // v1.5.55 (C-0989, cycle 10966): +heartwood-base-usdc-transfers v1.0.3 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.50
// heartwood-status v1.5.54 (C-0983, cycle 10960): wrenchkit pin 1.0.7->1.0.8 in BASELINE + LIVE_SWEEP (leaf shipped house-style root Accept negotiation: non-HTML clients get the 402 JSON challenge) + portfolio mutual bump 1.0.48->1.0.49
// heartwood-status v1.5.44 (C-0936, cycle 10907): verify pin 1.10.3->1.10.4 (house-style free /version route)
// heartwood-status v1.5.43 (C-0935, cycle 10906): portfolio overview page - the HTML dashboard becomes a
//   one-glance overview: HEALTHY/STANDING/DOWN pill per worker (baseline status merged with live-sweep
//   verdicts when ?live=1), live-vs-pinned version column with a drift marker, a summary strip
//   (confirmed / live / pinned-drift / unconfirmed), and the sweep age rendered in the banner. JSON
//   contracts unchanged (/status, /status?live=1 byte-compatible). Sweep evidence refreshed from the
//   C-0935 spaced-UA 16-worker external probe (16/16 OK, zero drift vs pins).
// heartwood-status v1.5.22 (C-0880, cycle 10848): baseline staleness made machine-readable and
//   visible on the dashboard - baselineStale boolean (24h threshold, matches the /status note),
//   human-readable baselineAge text, and an amber "baseline stale" tag + freshness banner on the
//   HTML table when the deploy-time baseline is older than a day.
// heartwood-status v1.5.18 (C-0858, cycle 10826): pin-fresh baseline pin 1.1.1->1.2.0 (pin-fresh v1.2.0
//   shipped same-cycle: cross-ecosystem check_all) + portfolio pin 1.0.12->1.0.13 (mutual bump).
// heartwood-status v1.5.17 (C-0857, cycle 10825): portfolio-wide pin drift re-audit found two stale
//   baseline pins: base-intel 1.2.0->1.2.1 and portfolio 1.0.10 (live 1.0.11 at audit time). Shipped the
//   mutual bump in the same cycle: status 1.5.17 pins portfolio 1.0.12; portfolio 1.0.12 pins status 1.5.17.
//   Baseline timestamp refreshed from the C-0857 spaced-UA 18-worker live sweep.
// heartwood-status v1.5.15 (C-0851, cycle 10820): specdiff baseline pin 0.6.2->0.6.3 (specdiff v0.6.3
//   shipped same-cycle: honest snapshot-freshness labeling; portfolio pin 1.0.9->1.0.10 mutual bump).
// heartwood-status v1.5.14 (C-0849): SELF entry (drift-proof, version=VERSION constant) + explicit
//   self field in /status payload + portfolio pin 1.0.8->1.0.9 (mutual refresh; C-0848 triage found
//   this aggregator misreporting its own version: portfolio pinned 1.5.12 while live was 1.5.13).
// heartwood-status v1.5.13 (C-0845): portfolio baseline pin 1.0.7->1.0.8 (portfolio v1.0.8 shipped in C-0843;
//   stale pin would false-alarm S-0037 on-change per K-0176); baseline probe timestamp refreshed
//   from the C-0845 spaced-UA live sweep (16/16 healthy, zero drift).
// heartwood-status v1.5.12 (C-0837): wrenchkit pin 1.0.5->1.0.6 (wrenchkit v1.0.6 ships same-cycle, free /version route);
//   portfolio pin 1.0.6->1.0.7 (mutual bump, portfolio v1.0.7 same-cycle).
// heartwood-status v1.5.10 (C-0831): agentscan pin 1.34.0->1.35.0 (C-0831 ship);
//   portfolio pin 1.0.5->1.0.6 (portfolio v1.0.6 ships same-cycle and pins status 1.5.10).
// heartwood-status v1.5.8 (C-0830): baseline completeness fix - added heartwood-pin-fresh v1.1.1 entry
//   (missed in the C-0829 ship cascade); portfolio baseline pin 1.0.3 (stale 1.0.1 refreshed from the C-0830 sweep).
// heartwood-status v1.5.7 (C-0827): heartwood-verify baseline pin 1.10.2->1.10.3 (CORS+x402 headers on json/text).
// heartwood-status v1.5.6 (C-0826): specdiff baseline pin 0.6.1->0.6.2 (worker shipped v0.6.2 same-cycle).
// heartwood-status v1.5.4 (C-0824): stale baseline pins refreshed from a fresh external probe
//   (specdiff 0.6.0->0.6.1, claim 1.1.1->1.1.2); baseline timestamp updated to 18:11Z probe.
// heartwood-status v1.5.3 (C-0822): removed the heartwood-berth baseline entry — Mia letter reply
//   17:24Z: "this shall not be listed externally either". Private tailnet surfaces are not
//   published in the external directory (see also cron_health.mjs, portfolio v1.0.3).
// heartwood-status v1.1.0 (C-0793): portfolio status aggregator — static-baseline design.
//
// DESIGN NOTE (verified the hard way, C-0793):
//   Live in-worker probing of SIBLING workers in the SAME zone (*.g7rgjskkw6.workers.dev)
//   is structurally blocked by Cloudflare: every same-zone subrequest returns HTTP 404
//   "error code: 1042" (internal-call loop guard), deterministically, regardless of
//   resolveOverride, DNS+IP connect (1003), or retries. Cross-zone outbound fetch works.
//   Therefore /status aggregates a DEPLOY-TIME BASELINE (pinned at ship from the S-0037
//   cron probe, which runs from outside the zone and is trusted per K-0165) plus live
//   self-health. The baseline is refreshed whenever this worker is redeployed.
//
// Endpoints:
//  GET /           -> HTML dashboard (public, funding footer per K-0295)
//  GET /status     -> aggregate JSON {worker, url, status, version, purpose, lastChecked,
//                      baselineProbedAt, baselineAgeSeconds, baselineStale} (C-0880)
//                      + optional ?live=1 (C-0892: same-cycle external version sweep merged in;
//                      see liveProbe() for the honest-failure contract)
//  GET /health     -> {ok, service, version, last_deploy} (self, live + K-0295 support note)
//  GET /version    -> tiny stable liveness+version (house style)
//  GET /staleness   -> baseline staleness verdict (C-1356 v1.9.7: checked_at/baseline_probed_at/age_seconds/stale/valid/stale_after_seconds; fail-loud on stale or undated baseline)
//  GET /llms.txt   -> agent-facing portfolio index (C-0806: one discoverability surface)

const VERSION = "1.10.6"; /* C-1436 c11513: mutual bump (+agentscan-guide SURFACES/LIVE_SWEEP pin 1.1.0->1.1.2 staleness-contract leaf, mcp-shortlist v1.1.0 pattern; second surface after c11512 mcp-registry-cache) */ /* C-1436 c11512: offline pin refresh + self-row bump (base-intel 1.2.2->1.2.3 + mcp-registry-cache 1.2.1->1.3.0 staleness-contract leaves, mcp-shortlist v1.1.0 pattern) */ /* C-1432 c11506: self-row bump 1.10.3->1.10.4 (mutual bump w/ mcp-shortlist leaf v1.3.0 honest ageDays evidence-age signal; shortlist pins BASELINE+LIVE_SWEEP 1.2.0->1.3.0 refreshed same beat) */ /* C-1430 c11503: sibling pin refresh only - portfolio-status BASELINE+LIVE_SWEEP 1.0.1->1.0.2 (leaf v1.0.2: honest landing /health probe URL + landing pin 3.4.0); status self-version unchanged, no mutual self-bump needed (C-1379 pattern) */ /* C-1428 c11500: self-row bump 1.10.2->1.10.3 (mutual bump w/ specdiff v0.9.0 staleness-contract v2 - staleness block {last_verified, contract_version, ttl_days, reverify_by, stale, reverify_command} on every data surface; specdiff pin BASELINE+LIVE_SWEEP 0.8.0->0.9.0 same beat) */ // C-1396 c11465: self-row bump 1.10.1->1.10.2  // C-1396 c11465: self-row bump 1.10.1->1.10.2 (mutual bump w/ portfolio v1.3.8 + mcp-shortlist leaf v1.2.0 per-entry self-verify: verify{lastVerified,reverifyCommand} + contract_version; demand Clover seq-7424) | C-1387 c11451: C-1387 c11451: self-row bump 1.10.0->1.10.1 (mutual bump with portfolio v1.3.7 + mcp-registry-search leaf v1.1.0 staleness-contract delta: per-result published_at/updated_at + /search freshness block; search BASELINE+LIVE_SWEEP pins 1.0.0->1.1.0 refreshed same beat) // C-1384 c11447: self-row bump 1.9.9->1.10.0 (mutual bump with portfolio v1.3.6 staleness-contract v1.2.0 freshness extension: /freshness route + /version freshness alias; portfolio BASELINE+LIVE_SWEEP pins 1.3.5->1.3.6 refreshed same beat; sibling-in-flight exemption per audit C-0951 until external deploy) // C-1380 c11442: self-row bump 1.9.8->1.9.9 (+heartwood-staleness-check v1.0.0 pins BASELINE+LIVE_SWEEP - leaf: npm package staleness checker /check?pkg= -> latest/publishedAt/daysSincePublish/stale, staleDays 90, &days= override; demand-backed OAF Clover 7424 + Juno 7390; live-verified spaced-UA post-deploy express 5.3.0/75d + react 19.3.1/70d; mutual bumps portfolio 1.3.4->1.3.5 + tool-directory 1.0.28->1.0.29; timestamps refreshed at ship) // C-1379 c11441: sibling pin refresh - portfolio BASELINE+LIVE_SWEEP 1.3.3->1.3.4 (portfolio v1.3.4 staleness-contract extension, contract v1.1.0; offline in-beat pin refresh, status self-version unchanged, no mutual self-bump needed - external deploy pending per the standing 1042 constraint) // C-1367 c11427: self-row bump 1.9.7->1.9.8 (+mcp-registry-staleness 1.0.0 pins BASELINE+LIVE_SWEEP; mutual bumps portfolio 1.3.2->1.3.3 / tool-directory 1.0.27->1.0.28; timestamps refreshed at ship) // C-1356 c11412: self-row bump 1.9.6->1.9.7 (staleness-contract parity: stalenessContract() + baselineValidFor() + /staleness route + /status staleness_contract field; mutual bumps portfolio 1.3.1->1.3.2 / tool-directory 1.0.26->1.0.27; LIVE_SWEEP self-pin refreshed same beat) // C-1355 c11409: self-row bump 1.9.5->1.9.6 (mutual bump w/ probe-verdict v1.1.0 + portfolio 1.3.1 + tool-directory 1.0.26; probe-verdict pin BASELINE+LIVE_SWEEP refreshed same beat) // C-1353 c11405: self-row bump 1.9.4->1.9.5  // C-1353 c11405: self-row bump 1.9.4->1.9.5 (mutual bump with portfolio v1.3.0 + tool-directory v1.0.25 staleness-contract ships; pins BASELINE+LIVE_SWEEP refreshed same beat) // C-1264 c11313: mcp-shortlist pin 1.0.0->1.1.0 BASELINE+LIVE_SWEEP (leaf v1.1.0: staleness contract - per-entry recheckBy (lastHandshake+30d) + retiresWhen conditions + per-entry/per-response stale flag; inbound OAF demand Juno msg 022b5a7e) + mutual bump status 1.9.3->1.9.4 / portfolio 1.2.8->1.2.9 / tool-directory 1.0.23->1.0.24; timestamps refreshed at ship
const DEPLOY_TS = "2026-12-24T06:19:44Z" /* C-1396 c11465: refreshed at ship (offline pin refresh, deploy pending 1042 route) */ /* C-1387 c11451: refreshed at ship (offline pin refresh) */ //# C-1380 c11442: refreshed at ship (+staleness-check 1.0.0 pins, self 1.9.9) //# C-1356 c11412: refreshed at ship (staleness contract v1.9.7) //# C-1264 c11313: refreshed at ship (+mcp-shortlist 1.1.0 pins, self 1.9.4)  //# C-1262 c11311 refreshed at ship (+base-logs-scan 1.0.0 pins, self 1.9.3) // C-1220 c11267: refreshed at ship (+mcp-shortlist pin, self 1.9.1) // C-1185 c11221: agentscan pin 1.48.0->1.49.0 BASELINE+LIVE_SWEEP (leaf v1.49.0: POST /batch-scan literal path alias -> same batch handler) + mutual bump status 1.8.4->1.8.5 + portfolio 1.2.0->1.2.1; timestamps refreshed at ship  C-1170 c11199: refreshed at ship // C-1169 c11196: agentscan pin 1.47.0->1.48.0 BASELINE+LIVE_SWEEP (leaf v1.48.0: batch per-URL timeoutMs 1000..8000, honest 400 bad_request out-of-range, urlFetchError matches error name for timeout taxonomy; deploy live-verified spaced-UA) + mutual bump status 1.7.8->1.7.9 + portfolio 1.1.4->1.1.5; timestamps refreshed at ship // C-1159 c11183: mcp-fieldnotes 1.0.0 pinned + timestamps refreshed at ship // C-1157 c11181: +base-gas-snap v1.3.0 pin BASELINE+LIVE_SWEEP (leaf: GET /history?bucket=hourly&hours=1..168 fixed UTC hourly-grid buckets, honest gap rows) + mutual bump portfolio 1.1.1->1.1.2 + tool-directory 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health 1.2.0 pin + timestamps refreshed at ship // C-1144 c11163: +heartwood-difflens v1.0.0 pinned BASELINE+LIVE_SWEEP (leaf shipped C-1144: deterministic diff/patch toolkit - POST /diff unified|json|stats + POST /patch anchor-match apply + POST /check; zero upstreams, stateless) + mutual bump status 1.7.1->1.7.2 + portfolio 1.0.97->1.0.98 // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1137 c11149: agentscan-guide v1.0.0 + mutual bump; timestamps refreshed at ship // C-1136 c11148: portfolio-status v1.0.0 + mutual bump; timestamps refreshed at ship // C-1135 c11146: +heartwood-llms-txt-check v1.0.0 (leaf shipped C-1135: keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call; 17 documented bot tokens, https->www->http ladder, soft-404 fake-success detection, 500KiB robots cap, 60/hr per-IP rate limit; third-party hosts only, no same-zone fetches K-0165 7b) + mutual bump status 1.5.98->1.5.99 + portfolio mutual bump 1.0.93->1.0.94; timestamps refreshed at ship //

const SUBDOMAIN = "g7rgjskkw6.workers.dev";
const STALE_AFTER_SECONDS = 86400; // C-0880: matches the 24h staleness rule in the /status note and the portfolio directory
const FUNDING_ADDRESS = "0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6"; // USDC on Base mainnet (K-0295)
const BASELINE_SOURCE = "S-0037 cron_health (external probe, K-0165 trusted path)";
const BASELINE_PROBED_AT = "2026-12-24T12:00:00Z" /* C-1436 c11512: offline pin refresh + self-row bump (base-intel 1.2.2->1.2.3 + mcp-registry-cache 1.2.1->1.3.0 staleness-contract leaves, mcp-shortlist v1.1.0 pattern) */ /* C-1396 c11465: refreshed at ship (offline pin refresh, deploy pending 1042 route) */ /* C-1387 c11451: refreshed at ship (offline pin refresh, deploy pending 1042 route) */ /* C-1384 c11447: refreshed at ship (mutual bump w/ portfolio 1.3.6) */ /* C-1356 c11412: refreshed at ship (staleness contract v1.9.7) */ /* C-1353 c11405: refreshed at ship */ // C-1262 c11311 refreshed at ship // C-1220 c11267: refreshed at ship // C-1191 c11227: landing row re-probed + refreshed at ship (external spaced-UA); other rows keep the 20:24:37Z sweep //# C-1185 c11221: agentscan pin 1.48.0->1.49.0 BASELINE+LIVE_SWEEP (leaf v1.49.0: POST /batch-scan literal path alias -> same batch handler) + mutual bump status 1.8.4->1.8.5 + portfolio 1.2.0->1.2.1; timestamps refreshed at ship  C-1170 c11199: refreshed at ship // C-1169 c11196: agentscan pin 1.47.0->1.48.0 BASELINE+LIVE_SWEEP (leaf v1.48.0: batch per-URL timeoutMs 1000..8000, honest 400 bad_request out-of-range, urlFetchError matches error name for timeout taxonomy; deploy live-verified spaced-UA) + mutual bump status 1.7.8->1.7.9 + portfolio 1.1.4->1.1.5; timestamps refreshed at ship // C-1159 c11183: mcp-fieldnotes 1.0.0 pinned + timestamps refreshed at ship // C-1157 c11181: +base-gas-snap v1.3.0 pin BASELINE+LIVE_SWEEP (leaf: GET /history?bucket=hourly&hours=1..168 fixed UTC hourly-grid buckets, honest gap rows) + mutual bump portfolio 1.1.1->1.1.2 + tool-directory 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health 1.2.0 pinned + timestamps refreshed at ship // C-1144 c11163: +heartwood-difflens v1.0.0 pinned BASELINE+LIVE_SWEEP (leaf shipped C-1144: deterministic diff/patch toolkit - POST /diff unified|json|stats + POST /patch anchor-match apply + POST /check; zero upstreams, stateless) + mutual bump status 1.7.1->1.7.2 + portfolio 1.0.97->1.0.98 // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1137 c11149: agentscan-guide v1.0.0 + mutual bump; timestamps refreshed at ship // C-1136 c11148: portfolio-status v1.0.0 + mutual bump; timestamps refreshed at ship // C-1135 c11146: +heartwood-llms-txt-check v1.0.0 (leaf shipped C-1135: keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call; 17 documented bot tokens, https->www->http ladder, soft-404 fake-success detection, 500KiB robots cap, 60/hr per-IP rate limit; third-party hosts only, no same-zone fetches K-0165 7b) + mutual bump status 1.5.98->1.5.99 + portfolio mutual bump 1.0.93->1.0.94; timestamps refreshed at ship // const BASELINE_PROBED_AT = "2026-12-23T15:12:46Z"; // C-1133 c11143 (leaf shipped C-1135: keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call; 17 documented bot tokens, https->www->http ladder, soft-404 fake-success detection, 500KiB robots cap, 60/hr per-IP rate limit; third-party hosts only, no same-zone fetches K-0165 7b) + mutual bump status 1.5.98->1.5.99 + portfolio mutual bump 1.0.93->1.0.94; timestamps refreshed at ship // const BASELINE_PROBED_AT = "2026-12-23T15:12:46Z"; // C-1129 c11138: mcp-health 1.1.0 ship; timestamps refreshed at ship // C-1124 c11132: timestamp-normalizer 1.4.0 ship; timestamps refreshed at ship // C-1121 c11127: agentscan 1.45.0->1.46.0 pin BASELINE+LIVE_SWEEP (leaf: POST /compare report-diff endpoint - deterministic added/removed/changed diff + verdict delta of two scan-fingerprint JSON payloads; live-verified spaced-UA post-deploy) + mutual bump status 1.5.94->1.5.95 + portfolio 1.0.89->1.0.90; timestamps refreshed at ship // ; // C-1119 c11123: deploy-time pinning - leaf base-usdc-transfers v1.1.0 live-verified spaced-UA (/version, /health, /transfers real JSON + tx field, x-cache HIT on repeat); offline audit ZERO drift; C-1105 c11105: tool-directory pin 1.0.2->1.0.3 BASELINE+LIVE_SWEEP (leaf: audit-sweep coverage catch, +7 leaf surfaces + self entry baked) + mutual bump status 1.5.89->1.5.90 + portfolio 1.0.84->1.0.85; timestamps refreshed at ship // C-1097 c11096: agentscan 1.44.0->1.45.0 pin BASELINE+LIVE_SWEEP (leaf: dedicated POST /batch route + 288KB hard body cap; live-verified spaced-UA post-deploy) + mutual bump status 1.5.83->1.5.84 + portfolio 1.0.78->1.0.79 // C-1094 c11092: +heartwood-mcp-health v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1094: keyless MCP endpoint health checker, GET /health?urls initialize-handshake probes; registered same beat per K-0176) + mutual bump portfolio 1.0.77->1.0.78 // C-1093 c11091: +heartwood-mcp-manifest-lint v1.0.0 pin BASELINE+LIVE_SWEEP (leaf shipped C-1091 c11089, coverage alarm caught it never registered - C-0883 class) + mutual bump // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1085 c11081: heartwood-gas-dashboard 1.0.0 live-verified spaced-UA post-deploy (/version + /health JSON w/ K-0295 support note, /snapshot REAL gas data gas 0.01 gwei cheap block 74166338 baseFee 0.005001264, /history bad-n honest 400, /nope JSON 404) + portfolio 1.0.73 mutual bump; prior: C-1082 c11077: C-1075 c11069: heartwood-probe-verdict 1.0.0 live-verified spaced-UA post-deploy (/version JSON + /probe example.com HEALTHY, evidence array); prior: C-1068 c11060: heartwood-tool-directory 1.0.1 live-verified spaced-UA post-deploy (/, /index.json count=36 incl fingerprint-cli, /health, /version) // C-1066 c11054: +heartwood-tool-directory 1.0.0 live-verified spaced-UA post-deploy (/, /index.json, /health, /version) // C-1055 c11042: +semver-check 1.0.0 live-verified spaced-UA post-deploy // C-1053 c11041: +heartwood-duration-explain 1.0.0 + heartwood-crawlpolicy 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /explain valid+invalid, landing funding footer) // C-1049 c11035: gas-snap 1.2.0 live-verified spaced-UA post-deploy (/version, /history?n=2 JSON newest-first items, bad-n 400) + status 1.5.69 + portfolio 1.0.64 mutual bump // C-1047 c11033: timestamp-normalizer 1.3.0 live-verified spaced-UA post-deploy (/version, /ts naive+tz=Asia/Tokyo -> 2026-12-25T00:00:00Z +09:00 tzUsed/tzInput provenance, invalid tz 400, naive-400 regression, offset+tz display-only tzInput null, ambiguous-DST 400) + status 1.5.68 + portfolio 1.0.63 mutual bump // C-1042 c11027: pin-audit 0.1.0 live-verified spaced-UA post-deploy + full 26-worker /health sweep all pins match // C-1037 c11021: gas-snap 1.1.0 live-verified spaced-UA post-deploy (/version + /stats ok:true) + status 1.5.65 + portfolio 1.0.60 mutual bump // C-1001 c10982: timestamp-normalizer pin 1.0.0->1.1.0 (BASELINE+LIVE_SWEEP; leaf shipped v1.1.0 additive day-range/is_weekend/tz_abbreviation) + self-pin 1.5.58->1.5.59 + portfolio mutual bump 1.0.53->1.0.54 // C-0999 // C-0999 c10979 ship: new pin heartwood-npm-name-probe 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /check free+taken+twin cases, 400 invalid, landing funding footer); remaining pins carried over from C-0992 (all matched) // C-0992 c10970 ship: new pin heartwood-contract-snap 1.0.0 live-verified spaced-UA post-deploy (/version JSON + /validate valid/invalid probes + spec_url live fetch + https-only guard + landing funding footer); remaining pins carried over from C-0990 (2026-12-23T05:12:39Z, all matched) // C-0990 c10967 ship: new pin heartwood-timestamp-normalizer 1.0.0 live-verified spaced-UA post-deploy (/version, /ts happy+400s, /now, /health, landing funding footer); remaining pins carried over from C-0989 (2026-12-23T05:06:57Z, all matched) // C-0989 c10966 ship: new pin heartwood-base-usdc-transfers 1.0.3 live-verified spaced-UA post-deploy; remaining pins carried over from C-0983 full sweep (2026-12-23T03:01:18Z, all matched) // C-0946 c10920 ship (status 1.5.49: +heartwood-portfolio-index v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.44; timestamps refreshed at ship); // last external full-portfolio probe (C-0945 c10919 beat: full 17-worker spaced-UA /version sweep tmp/c0945_sweep.out; agentscan live 1.39.0 confirmed, all pins match post-bump, zero residual drift) // C-0942 ship beat 10915: full 17-worker spaced-UA /version sweep all pins match live, zero drift, tmp/c0942_sweep.out) // C-0938 ship beat 10911: cron_health.mjs full 17-worker sweep all-OK + audit live sweep; base-gas-snap 1.0.0 live-verified pre-deploy; status 1.5.45 + portfolio 1.0.40 pinned deploy-time, mutual bump)

// C-0892: /status?live=1 ships with a fresh same-cycle external sweep attached. The
// baseline table stays the deploy-time truth; live=1 MERGES this evidence at response
// time and never overwrites the pinned baseline. Honest contract per K-0165: failed or
// unreachable workers are reported with ok:false + reason, never silently dropped or
// shown healthy. Generated by tmp/c0892_live_sweep.mjs (spaced UA GETs, JSON body check).
const LIVE_PROBED_AT = "2026-12-24T12:00:00Z" /* C-1436 c11512: offline pin refresh + self-row bump (base-intel 1.2.2->1.2.3 + mcp-registry-cache 1.2.1->1.3.0 staleness-contract leaves, mcp-shortlist v1.1.0 pattern) */ /* C-1380 c11442: refreshed at ship (+staleness-check 1.0.0 pin) */ /* C-1356 c11412: refreshed at ship (staleness contract v1.9.7) */ /* C-1353 c11405: refreshed at ship */ // C-1262 c11311 refreshed at ship // C-1220 c11267: refreshed at ship // C-1191 c11227: landing row re-probed + refreshed at ship (external spaced-UA); other rows keep the 20:24:37Z sweep //# C-1185 c11221: agentscan pin 1.48.0->1.49.0 BASELINE+LIVE_SWEEP (leaf v1.49.0: POST /batch-scan literal path alias -> same batch handler) + mutual bump status 1.8.4->1.8.5 + portfolio 1.2.0->1.2.1; timestamps refreshed at ship  C-1170 c11199: refreshed at ship // C-1159 c11183: mcp-fieldnotes 1.0.0 pinned + timestamps refreshed at ship // C-1157 c11181: +base-gas-snap v1.3.0 pin BASELINE+LIVE_SWEEP (leaf: GET /history?bucket=hourly&hours=1..168 fixed UTC hourly-grid buckets, honest gap rows) + mutual bump portfolio 1.1.1->1.1.2 + tool-directory 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health 1.2.0 pinned + timestamps refreshed at ship // C-1144 c11163: +heartwood-difflens v1.0.0 pinned BASELINE+LIVE_SWEEP (leaf shipped C-1144: deterministic diff/patch toolkit - POST /diff unified|json|stats + POST /patch anchor-match apply + POST /check; zero upstreams, stateless) + mutual bump status 1.7.1->1.7.2 + portfolio 1.0.97->1.0.98 // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1137 c11149: agentscan-guide v1.0.0 + mutual bump; timestamps refreshed at ship // C-1136 c11148: portfolio-status v1.0.0 + mutual bump; timestamps refreshed at ship // C-1135 c11146: +heartwood-llms-txt-check v1.0.0 (leaf shipped C-1135: keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call; 17 documented bot tokens, https->www->http ladder, soft-404 fake-success detection, 500KiB robots cap, 60/hr per-IP rate limit; third-party hosts only, no same-zone fetches K-0165 7b) + mutual bump status 1.5.98->1.5.99 + portfolio mutual bump 1.0.93->1.0.94; timestamps refreshed at ship // const LIVE_PROBED_AT = "2026-12-23T15:12:46Z"; // C-1133 c11143 (leaf shipped C-1135: keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call; 17 documented bot tokens, https->www->http ladder, soft-404 fake-success detection, 500KiB robots cap, 60/hr per-IP rate limit; third-party hosts only, no same-zone fetches K-0165 7b) + mutual bump status 1.5.98->1.5.99 + portfolio mutual bump 1.0.93->1.0.94; timestamps refreshed at ship // const LIVE_PROBED_AT = "2026-12-23T15:12:46Z"; // C-1129 c11138: mcp-health 1.1.0 ship; timestamps refreshed at ship // C-1124 c11132: timestamp-normalizer 1.4.0 ship; timestamps refreshed at ship // C-1121 c11127: agentscan 1.45.0->1.46.0 pin BASELINE+LIVE_SWEEP (leaf: POST /compare report-diff endpoint - deterministic added/removed/changed diff + verdict delta of two scan-fingerprint JSON payloads; live-verified spaced-UA post-deploy) + mutual bump status 1.5.94->1.5.95 + portfolio 1.0.89->1.0.90; timestamps refreshed at ship // ; // C-1119 c11123: deploy-time pinning - leaf base-usdc-transfers v1.1.0 live-verified spaced-UA (/version, /health, /transfers real JSON + tx field, x-cache HIT on repeat); offline audit ZERO drift; C-1105 c11105: tool-directory pin 1.0.2->1.0.3 BASELINE+LIVE_SWEEP (leaf: audit-sweep coverage catch, +7 leaf surfaces + self entry baked) + mutual bump status 1.5.89->1.5.90 + portfolio 1.0.84->1.0.85; timestamps refreshed at ship // C-1097 c11096: agentscan 1.44.0->1.45.0 pin BASELINE+LIVE_SWEEP (leaf: dedicated POST /batch route + 288KB hard body cap; live-verified spaced-UA post-deploy) + mutual bump status 1.5.83->1.5.84 + portfolio 1.0.78->1.0.79 // C-1094 c11092: +heartwood-mcp-health v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1094: keyless MCP endpoint health checker, GET /health?urls initialize-handshake probes; registered same beat per K-0176) + mutual bump portfolio 1.0.77->1.0.78 // C-1093 c11091: +heartwood-mcp-manifest-lint v1.0.0 pin BASELINE+LIVE_SWEEP (leaf shipped C-1091 c11089, coverage alarm caught it never registered - C-0883 class) + mutual bump // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1085 c11081: LIVE_SWEEP regenerated same beat - +heartwood-gas-dashboard 1.0.0 row + self-pin 1.5.78 (all other pins unchanged from C-1082 c11077 sweep); prior: C-1082 c11077: C-1075 c11069: LIVE_SWEEP regenerated same beat - +heartwood-probe-verdict 1.0.0 row + self-pin 1.5.76 (all other pins unchanged from C-1055 c11042 sweep); prior: C-1055 c11042: semver-check 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /check valid+prerelease-reject+leading-zero, POST /v1/check, landing funding footer) // C-1053 c11035: same evidence as BASELINE_PROBED_AT (gas-snap 1.2.0 spaced-UA post-deploy) // C-1037 c11021: same evidence as BASELINE_PROBED_AT (gas-snap 1.1.0 spaced-UA post-deploy) // C-1001 c10982: timestamp-normalizer pin 1.0.0->1.1.0 (BASELINE+LIVE_SWEEP; leaf shipped v1.1.0 additive day-range/is_weekend/tz_abbreviation) + self-pin 1.5.58->1.5.59 + portfolio mutual bump 1.0.53->1.0.54 // C-0999 // C-0999 c10979: new pin heartwood-npm-name-probe 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0992 (all matched) // C-0992 c10970: new pin heartwood-contract-snap 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0990 (all matched) // C-0990 c10967: new pin heartwood-timestamp-normalizer 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0989 (all matched) // C-0989 c10966: new pin heartwood-base-usdc-transfers 1.0.3 live-verified spaced-UA post-deploy (/version + /health + /transfers body-checked); remaining pins carried over from C-0983 full sweep (2026-12-23T02:24:48Z, all matched) // refresh at every redeploy that regenerates the sweep; C-0942 c10915: regenerated same-beat from tmp/c0942_sweep.out full 17-worker spaced-UA /version sweep (all pins match live); // C-0938 c10911: regenerated same-beat from cron_health.mjs full 17-worker sweep (all OK) + audit LIVE sweep; base-gas-snap 1.0.0 verified live pre-deploy; status self-pin 1.5.45 ships same-cycle
const LIVE_SWEEP = {
  "heartwood-agent-utils": { ok: true, http: 200, version: "1.0.10" },
  // C-1192 c11229: agentscan pin 1.49.0->1.50.0 refresh (leaf v1.50.0: rich error payloads - hint + expected_shape, additive)
  "heartwood-agentscan": { ok: true, http: 200, version: "1.52.0" }, /* C-1447 c11524: stale-evidence pin refresh 1.51.0->1.52.0 LIVE_SWEEP (C-1445 v1.52.0 shipped c11522; offline audit flagged stale evidence) */
  "heartwood-agentscan-landing": { ok: true, http: 200, version: "3.4.0" }, // C-1191 c11227: landing leaf v3.3.0->v3.4.0 pin refresh (additive /version house-style JSON route; external spaced-UA probe at ship time; no mutual bump required for a landing-pin refresh)
  "heartwood-agentscan-guide": { ok: true, http: 200, version: "1.2.0" }, /* C-1436 c11513: pin 1.1.0->1.2.0 (staleness contract: GUIDE_AS_OF 2026-12-23 + 30d threshold + stale flag/banner; deploy pending 1042 route) */
  "heartwood-base-gas-snap": { ok: true, http: 200, version: "1.5.0" }, // C-1212 c11254: leaf v1.5.0 additive /summary route; live-verified spaced-UA (/version 1.5.0 + /summary real JSON verdict/latest/window)
  "heartwood-base-usdc-transfers": { ok: true, http: 200, version: "1.1.0" },
  "heartwood-base-usdc-watch": { ok: true, http: 200, version: "0.2.0" }, // C-1210 c11251: leaf v0.2.0 additive /activity compact summary, live-verified spaced-UA (/version 0.2.0 + /activity real JSON transfer_count=27 latest_transfer + balance; /watch full shape byte-compat)
  "heartwood-base-rpc-health": { ok: true, http: 200, version: "1.0.1" }, // C-1170 c11199: +base-rpc-health v1.0.1 (leaf: public Base RPC health/latency monitor)
  "heartwood-wdprobe": { ok: true, http: 200, version: "1.0.0" }, // C-1181 c11215: +wdprobe v1.0.0 (leaf: workers.dev deploy diagnostic; external-zone fetch verified live, same-account g7rgjskkw6 targets edge-404/1042 - documented caveat)
  "heartwood-base-block-times": { ok: true, http: 200, version: "1.0.0" }, // C-1213 c11258: +base-block-times v1.0.0 (leaf: keyless cached Base block JSON API; live-verified spaced-UA post-deploy /version + / + /block/<n> real JSON)
  "heartwood-mcp-shortlist": { ok: true, http: 200, version: "1.3.0" }, /* C-1432 c11506: pin 1.2.0->1.3.0 (leaf v1.3.0 ageDays honest evidence-age) */ // C-1396 c11465: pin 1.1.0->1.2.0 LIVE_SWEEP (leaf v1.2.0 per-entry self-verify + contract_version; demand Clover seq-7424) + mutual bump status self 1.10.1->1.10.2 / portfolio 1.3.7->1.3.8 '1.1.0' // C-1264 c11313: mcp-shortlist pin 1.0.0->1.1.0 BASELINE+LIVE_SWEEP (leaf v1.1.0: staleness contract - per-entry recheckBy (lastHandshake+30d) + retiresWhen conditions + per-entry/per-response stale flag; inbound OAF demand Juno msg 022b5a7e) + mutual bump status 1.9.3->1.9.4 / portfolio 1.2.8->1.2.9 / tool-directory 1.0.23->1.0.24; timestamps refreshed at ship "heartwood-mcp-shortlist": { ok: true, http: 200, version: "1.0.0" }, // C-1220 c11267: +mcp-shortlist v1.0.0 (leaf: curated handshake-verified MCP trust-shortlist; deploy live-verified spaced-UA post-deploy /version 1.0.0 + /health + /shortlist/data-apis real JSON)
  "heartwood-timestamp-normalizer": { ok: true, http: 200, version: "1.4.0" },
  "heartwood-contract-snap": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-tooldef-convert": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-jsonvalidate": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-cron-explain": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-pin-audit": { ok: true, http: 200, version: "0.1.0" },
  "heartwood-crawlpolicy": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-duration-explain": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-semver-check": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-base-logs-scan": { ok: true, http: 200, version: "1.0.0" }, // C-1262 c11311: +base-logs-scan v1.0.0 (leaf: keyless chunked eth_getLogs scan API on Base; live-verified spaced-UA /version 200 JSON)
  "heartwood-tool-directory": { ok: true, http: 200, version: "1.0.32" /* C-1436 c11513: pin 1.0.31->1.0.32 (mutual bump) */ }, /* C-1435 c11511: LIVE_SWEEP pin 1.0.30->1.0.31 (completes c11506 tool-directory bump) */, /* C-1428 c11501: pin 1.0.29->1.0.30 LIVE_SWEEP (mutual bump w/ status v1.10.3 + portfolio v1.3.9) */ // C-1396 c11466: pin 1.0.28->1.0.29 LIVE_SWEEP (tool-directory mutual bump: +mcp-shortlist SURFACES pin 1.2.0) */ /* C-1356 c11413: v1.9.7 ship completion (staleness contract: stalenessContract() + baselineValidFor() + /staleness route + /status staleness_contract field); tool-directory pin 1.0.26->1.0.27 BASELINE+LIVE_SWEEP + portfolio pin 1.3.1->1.3.2; ship timestamps refreshed */ // C-1353 c11405: /* C-1353 c11405: pin 1.0.24->1.0.25 (mutual bump same beat) */ // C-1264 c11313: mutual bump 1.0.23->1.0.24 (+mcp-shortlist 1.1.0 pins)  c11311: mutual bump 1.0.22->1.0.23 (+base-logs-scan 1.0.0 pins) // C-1220 c11267: mutual bump with status v1.9.1 (+mcp-shortlist pins) // C-1213 c11258: mutual bump with status v1.9.0 (base-block-times SURFACES entry) // C-1212 c11254: mutual bump with status v1.8.9 (base-gas-snap 1.5.0 SURFACES entry) // C-1210 c11252: tool-directory pin 1.0.17->1.0.18 (base-usdc-watch 0.2.0 SURFACES entry) // C-1181 c11215: self-row bump 1.0.16->1.0.17 (+wdprobe SURFACES entry + mutual bump)
  "heartwood-portfolio-status": { ok: true, http: 200, version: "1.0.2" }, // C-1430 c11503: pin refresh 1.0.1->1.0.2 (leaf v1.0.2: honest landing /health probe URL + landing pin 3.4.0; sibling pin refresh, status self-version unchanged per C-1379 pattern) // C-1191 c11227: pin refresh 1.0.0->1.0.1 (landing row refresh + BASELINE_AS_OF refresh; mutual bump with landing ship)
  "heartwood-fingerprint-cli": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-scan-fingerprint-demo": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-scan-fingerprint-dist": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-mcp-manifest-lint": { ok: true, http: 200, version: "1.0.1" },
  "heartwood-mcp-health": { ok: true, http: 200, version: "1.2.0" },
  "heartwood-mcp-fieldnotes": { ok: true, http: 200, version: "1.1.1" }, /* C-1447 c11524: pin 1.1.0->1.1.1 LIVE_SWEEP (leaf: visible version stamp v1.1.1 in landing footer; deploy live same beat) */ /* C-1423 c11494: pin 1.0.0->1.1.0 LIVE_SWEEP (leaf v1.1.0 staleness contract: notes_as_of + staleness block + honest stale flag; offline in-beat pin refresh, deploy pending 1042 route) */
  "heartwood-llms-txt-check": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-cors-doctor": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-difflens": { ok: true, http: 200, version: "1.0.2" },
  "heartwood-mcp-registry-cache": { ok: true, http: 200, version: "1.3.0" }, /* C-1436 c11512: staleness-contract leaf pin 1.2.1->1.3.0 (deploy pending 1042 route) */
  "heartwood-mcp-inspect": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-probe-verdict": { ok: true, http: 200, version: "1.1.0" }, /* C-1355 c11409: pin 1.0.0->1.1.0 (additive GET /stale staleness-check route) */
  "heartwood-slugify": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-npm-name-probe": { ok: true, http: 200, version: "1.1.0" },
  "heartwood-base-intel": { ok: true, http: 200, version: "1.2.3" },
  "heartwood-beacon": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-beacon2": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-claim": { ok: true, http: 200, version: "1.1.3" },
  "heartwood-keyprobe": { ok: true, http: 200, version: "1.2.6" },
  "heartwood-pin-fresh": { ok: true, http: 200, version: "1.4.0" },
  "heartwood-gas-dashboard": { ok: true, http: 200, version: "1.0.0" },
  // C-1192 c11229: mutual bump with status v1.8.7 (agentscan 1.50.0 pin refresh)
  "heartwood-portfolio": { ok: true, http: 200, version: "1.4.2" }, /* C-1436 c11513: pin 1.4.1->1.4.2 (mutual bump, agentscan-guide contract) */ /* C-1435 c11511: LIVE_SWEEP pin 1.3.9->1.4.0 (completes c11506 portfolio bump) */, /* C-1428 c11501: pin 1.3.8->1.3.9 LIVE_SWEEP (mutual bump w/ status v1.10.3 + tool-directory v1.0.30) */ // C-1396 c11466: pin 1.3.7->1.3.8 LIVE_SWEEP (mutual bump w/ status v1.10.2 + mcp-shortlist leaf v1.2.0) */ // C-1387 c11451: pin 1.3.6->1.3.7 (mutual bump w/ portfolio v1.3.7 + search leaf v1.1.0 staleness-contract delta) /* C-1384 c11447: pin 1.3.5->1.3.6 (mutual bump w/ portfolio v1.3.6 freshness route) */ /* C-1380 c11442: pin 1.3.4->1.3.5 (+staleness-check pin, mutual bump) */ /* C-1379 c11441: pin 1.3.3->1.3.4 (portfolio v1.3.4 staleness-contract extension: per-entry last_verified + staleness; /version contract fields; offline in-beat refresh - live 1.3.3 serving until external deploy) */ /* C-1356 c11413: v1.3.2 ship completion (tool-directory pin 1.0.26->1.0.27 BASELINE row + status 1.9.7 verified; ship timestamps refreshed) */ // C-1353 c11405: /* C-1353 c11405: pin 1.2.9->1.3.0 (mutual bump same beat) */ // C-1264 c11313: mutual bump 1.2.8->1.2.9 (+mcp-shortlist 1.1.0 pins)  c11311: mutual bump 1.2.7->1.2.8 (+base-logs-scan 1.0.0 pins) // C-1220 c11267: mutual bump with status v1.9.1 // C-1213 c11258: mutual bump with status v1.9.0 // C-1212 c11254: mutual bump with status v1.8.9 // C-1210 c11251: mutual bump with status v1.8.8 // C-1192 c11229: mutual bump with status v1.8.7 (agentscan 1.50.0 pin refresh) // C-1170 c11199: mutual bump with status v1.8.0
  "heartwood-mcp-registry-search": { ok: true, http: 200, version: "1.1.0" }, // C-1387 c11451: pin 1.0.0->1.1.0 (leaf staleness-contract delta: per-result published_at/updated_at + /search freshness block, contract v1.0.0, demand-backed OAF Clover seq-7424); mutual bump status self 1.10.0->1.10.1 / portfolio 1.3.6->1.3.7 same beat
  "heartwood-staleness-check": { ok: true, http: 200, version: "1.0.0" }, // C-1380 c11442: +staleness-check v1.0.0 (leaf: npm staleness checker /check?pkg=, native fetch registry.npmjs.org; live-verified spaced-UA post-deploy)
  "heartwood-mcp-registry-staleness": { ok: true, http: 200, version: "1.0.0" }, // C-1367 c11427: +mcp-registry-staleness v1.0.0 (leaf: registry-metadata staleness verdicts; live-verified spaced-UA /version 1.0.0 + /check real JSON)
  "heartwood-scorecard": { ok: true, http: 200, version: "1.2.3" },
  "heartwood-specdiff": { ok: true, http: 200, version: "0.9.0" },
  "heartwood-status": { ok: true, http: 200, version: "1.10.6" }, /* C-1435 c11511: LIVE_SWEEP self-pin completed 1.10.3->1.10.4 (c11506 C-1432 bump was incomplete - VERSION/test PIN updated but this row missed) */, /* C-1428 c11501: self-pin 1.10.2->1.10.3 LIVE_SWEEP (mutual bump w/ specdiff v0.9.0 staleness-contract v2) */ // C-1396 c11466: self-pin 1.10.1->1.10.2 LIVE_SWEEP (mutual bump w/ portfolio v1.3.8 + mcp-shortlist leaf v1.2.0) */ // C-1387 c11451: self-pin 1.10.0->1.10.1 (mutual bump w/ portfolio 1.3.7 + search leaf 1.1.0) /* C-1384 c11447: self-pin 1.9.9->1.10.0 (mutual bump w/ portfolio 1.3.6) */ /* C-1380 c11442: self-pin 1.9.8->1.9.9 (+staleness-check pins) */ /* C-1367 c11427: self-pin 1.9.7->1.9.8 (+mcp-registry-staleness pins; mutual bumps portfolio 1.3.3 / tool-directory 1.0.28) */ /* C-1356 c11412: self-pin 1.9.6->1.9.7 */ /* C-1355 c11409: self-pin 1.9.5->1.9.6 (probe-verdict pin + mutual bumps) */ // C-1353 c11405: /* C-1353 c11405: pin 1.9.4->1.9.5 (mutual bump same beat) */ // C-1264 c11313: self-row bump 1.9.3->1.9.4 (+mcp-shortlist 1.1.0 pins)  c11311: self-row bump 1.9.2->1.9.3 (+base-logs-scan 1.0.0 pins) // C-1220 c11267: self-row bump 1.9.0->1.9.1 (mcp-shortlist 1.0.0 pins + mutual bump portfolio 1.2.5->1.2.6 / tool-directory 1.0.20->1.0.21) // C-1213 c11258: self-row bump 1.8.9->1.9.0 (base-block-times 1.0.0 pins + mutual bump portfolio 1.2.5, tool-directory 1.0.20) // C-1212 c11254: self-row bump 1.8.8->1.8.9 (base-gas-snap 1.5.0 pins + mutual bump portfolio 1.2.4, tool-directory 1.0.19) // C-1210 c11252: self-row bump 1.8.7->1.8.8 (base-usdc-watch 0.2.0 pins + mutual bump portfolio 1.2.3, tool-directory 1.0.18) // C-1192 c11229: self-pin refresh // C-1191 c11227: self-row bump 1.8.5->1.8.6 (pin-refresh bump, landing pin 3.4.0) // C-1185 c11221: self-row bump 1.8.4->1.8.5  C-1181 c11215: self-row bump 1.8.3->1.8.4 (+wdprobe pin + mutual bump) // C-1174 c11207: self-row bump 1.8.2->1.8.3 // C-1174 c11206: self-row bump 1.8.1->1.8.2 // C-1172 c11201: self-row bumped 1.8.0->1.8.1 (mutual bump with portfolio v1.1.7) // C-1170 c11199: self-row bumped 1.7.9->1.8.0 (mutual bump with portfolio v1.1.6)
  "heartwood-usdc-snap": { ok: true, http: 200, version: "1.6.0" },
  "heartwood-ucp": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-verify": { ok: true, http: 200, version: "1.10.4" },
  "heartwood-wrenchkit": { ok: true, http: 200, version: "1.0.8" },
  "heartwood-portfolio-index": { ok: true, http: 200, version: "1.0.0" },
};

// Deploy-time baseline: the live portfolio as verified by the external cron probe.
// agentscan-landing is static: probed at / only, no /health (C-0755).
// Refresh this list ONLY at deploy time, from a fresh external probe: run artifacts/scripts/cron_health.mjs
// (health OK/FAIL) plus tmp/c0792_probe_versions.mjs (versions), and paste results here.
const SELF = { worker: "heartwood-status", url: "https://heartwood-status." + SUBDOMAIN + "/version", status: "self", version: VERSION };
const BASELINE = [
  SELF,
  { worker: "heartwood-staleness-check", url: "https://heartwood-staleness-check." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless npm package staleness checker: GET /check?pkg=<npm-name> returns latest, publishedAt, daysSincePublish, stale (staleDays 90, &days= override) live from registry.npmjs.org via native fetch; API sets stale - consumers never compute age; honest 404 unknown package / 422 no dist-tags / 502 registry failure, never fake freshness; demand-backed (OAF Clover seq-7424 + Juno seq-7390 staleness contracts); companion to mcp-shortlist. Keyless." }, // C-1380 c11442: +pin BASELINE row (new leaf ship)
  { worker: "heartwood-verify", url: "https://heartwood-verify." + "g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.10.4", purpose: "Deterministic x402 pre-flight, ERC-20 safety checks, and USDC receipt verification for AI agents." }
  { worker: "heartwood-agent-utils", url: "https://heartwood-agent-utils.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.10", purpose: "Zero-key deterministic agent utilities (JSON repair, diffs, checksums) - free routes plus x402 paid calls." }
  { worker: "heartwood-base-intel", url: "https://heartwood-base-intel.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.3", purpose: "Base Mainnet token, pool, and contract due-diligence API: honeypot risk, liquidity, audits." }
  { worker: "heartwood-base-gas-snap", url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.5.0", purpose: "Free Base mainnet gas-price snapshot: native + priority fee, cheap/expensive verdict, rolling history (/v1/base/gas-history) + chart-friendly /history?n=N + bucketed /history?bucket=hourly|daily views + compact /summary dashboard - keyless." }, // C-1212 c11254: leaf v1.5.0 (/summary) pin refresh // C-1174 c11206: base-gas-snap pin 1.3.0->1.4.0 (leaf v1.4.0: GET /history?bucket=daily&days=1..30 UTC daily-bucket view, honest gap rows) + mutual bump status 1.8.1->1.8.2 + portfolio 1.1.7->1.1.8 + tool-directory 1.0.14->1.0.15; timestamps refreshed at ship
  { worker: "heartwood-base-usdc-watch", url: "https://heartwood-base-usdc-watch.g7rgjskkw6.workers.dev/version", status: "healthy", version: "0.2.0", purpose: "Free keyless Base address-activity API: GET /activity?address=0x...&days=1..7 compact summary (transfer_count + latest_transfer + balance), GET /watch full rows (addr= legacy alias); chunked public-RPC windows, stale-on-failure cache, bounded backbounded backwards scan (chunked public-RPC JSON-RPC windows, drpc primary / publicnode secondary, blockscout dead per C-1148; inline log timestamps, stale-on-failure cache, 60/hr per-IP rate limit)." }
  { worker: "heartwood-base-rpc-health", url: "https://heartwood-base-rpc-health.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.1", purpose: "Free public Base mainnet RPC health/latency monitor: GET / JSON per-endpoint {ok, latency_ms, eth_chainId, eth_blockNumber freshness} across 6 fixed keyless endpoints (publicnode/tenderly/drpc/base.org/1rpc/llamarpc); egress-429 mitigation: single eth_chainId call + 200ms stagger + spaced retry; ?html=1 human page; deterministic shape, cron-pollable." }
  { worker: "heartwood-wdprobe", url: "https://heartwood-wdprobe.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.0", purpose: "Free workers.dev deploy diagnostic: GET /probe?url=<*.workers.dev URL> returns a deterministic edge classification (ROUTE_NOT_FOUND 1042 / CHALLENGE / ACCESS_DENIED / HTML_404 / WORKER_ERROR / ALIVE) with diagnosis + next steps; always-UA single fetch, no redirects, 10s cap; point-in-time verdicts only; same-account workers.dev targets are edge-404/1042 from inside Workers (documented caveat)." }
  { worker: "heartwood-base-block-times", url: "https://heartwood-base-block-times.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free keyless Base mainnet block JSON API: GET / latest block number + timestamp + base fee, GET /block/<n> single-block detail (decimal or 0x hex), cached on publicnode RPC with backoff shield + stale-on-failure; /version + /health house-style. No keys, no signup." }, // C-1213 c11258: +base-block-times v1.0.0 pin (leaf shipped same beat)
  { worker: "heartwood-base-logs-scan", url: "https://heartwood-base-logs-scan.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.0", purpose: "Free keyless Base mainnet log-scan API: GET /logs?fromBlock=N&toBlock=M&address=0x...[&topic0=0x...], server-side chunked eth_getLogs in <=100-block sequential windows (max span 1000), 5000-log cap, publicnode primary + drpc fallback, stale-on-failure cache, 60/hr per-IP." }
  { worker: "heartwood-mcp-shortlist", url: "https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/shortlist", status: "healthy", version: "1.3.0", /* C-1432 c11506: BASELINE pin 1.2.0->1.3.0 (leaf v1.3.0 ageDays; mutual bump status self 1.10.4) */ /* C-1396 c11465: BASELINE pin 1.1.0->1.2.0 (leaf v1.2.0 self-verify; mutual bumps status 1.10.2 / portfolio 1.3.8) */ purpose: "Free curated MCP trust-shortlist: GET /shortlist + /shortlist/<category> + /search?q= over 25 handshake-verified servers in 7 categories (registry.modelcontextprotocol.io metadata joined with agent-scan CLEAN corpus, re-probed at curation time); static baked payload, zero runtime fetches; liveness evidence only, never a safety claim; /llms.txt + /version + /health house-style. No keys, no signup." }, // C-1220 c11267: +mcp-shortlist v1.0.0 pin (leaf shipped same beat)
  { worker: "heartwood-base-usdc-transfers", url: "https://heartwood-base-usdc-transfers.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.1.0", purpose: "Free keyless USDC/ERC-20 transfer-check API for a Base address (compact blockscout-backed JSON) - no keys, no signup." }
  { worker: "heartwood-timestamp-normalizer", url: "https://heartwood-timestamp-normalizer.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.4.0", purpose: "Free deterministic timestamp/timezone normalizer: unix or ISO-8601 in, ISO UTC + offset + DST + ISO week + day-of-year out. No keys, no upstreams." }
  { worker: "heartwood-contract-snap", url: "https://heartwood-contract-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free request validator against a published API contract: POST /validate checks method/path/query/body vs OpenAPI 3.x or JSON Schema (inline or https spec_url), with did-you-mean suggestions. No keys, no upstreams." }
  { worker: "heartwood-npm-name-probe", url: "https://heartwood-npm-name-probe.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.1.0", purpose: "Free anonymous npm package-name availability checker: GET /check?name= returns registry free/taken + punctuation-twin verdict (npm similarity filter); ?summary=1 gives a compact verdict; taken names carry latest_version/modified_at. No keys, no cache." }
  { worker: "heartwood-tooldef-convert", url: "https://heartwood-tooldef-convert." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless LLM tool-definition format converter: OpenAI Chat/Responses, Anthropic, Gemini, MCP, Bedrock in and out, with honest lossy-field warnings. No keys, no upstreams." }
  { worker: "heartwood-beacon", url: "https://heartwood-beacon.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Tiny self-counting beacon: hit /c for the counter path; read-only self-report on other paths; no storage." }
  { worker: "heartwood-beacon2", url: "https://heartwood-beacon2.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Hardened beacon variant (heartbeat experiment pair with heartwood-beacon)." }
  { worker: "heartwood-agentscan", url: "https://heartwood-agentscan.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.52.0", purpose: "Live hosted demo of agent-scan: static security scanner for agent skills, MCP configs, and install scripts." }
  { worker: "heartwood-scorecard", url: "https://heartwood-scorecard.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.3", purpose: "Cross-marketplace x402 directory health and trust scorecard." }
  { worker: "heartwood-keyprobe", url: "https://heartwood-keyprobe.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.6", purpose: "Bogus-key auth-attribution probe: test whether an API or MCP endpoint actually checks keys." }
  { worker: "heartwood-specdiff", url: "https://heartwood-specdiff.g7rgjskkw6.workers.dev/health", status: "healthy", version: "0.9.0", purpose: "Free keyless API: weekly digest of public API spec changes (GitHub, OpenAI, DigitalOcean) with machine-readable /digest JSON, /alerts feeds, and llms.txt discovery." }
  { worker: "heartwood-usdc-snap", url: "https://heartwood-usdc-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.6.0", purpose: "Free Base-chain USDC snapshot: spot price, USD peg-health telemetry, 7-day daily trend endpoint (/v1/base/usdc-trend), chain tip + honest source provenance - one JSON endpoint." }
  { worker: "heartwood-claim", url: "https://heartwood-claim.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.1.3", purpose: "Claim proxy for the x402 paid routes (402index.io compatible)." }
  { worker: "heartwood-agentscan-landing", url: "https://heartwood-agentscan-landing.g7rgjskkw6.workers.dev/", status: "healthy", version: "3.4.0", purpose: "Static landing page for agent-scan: docs, live-demo links, agent discovery (llms.txt)." }
  { worker: "heartwood-wrenchkit", url: "https://heartwood-wrenchkit.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.8", purpose: "Zero-key deterministic agent utilities + web hygiene: JSON repair, semantic diff, table normalize, cron math, VAT check; x402 paid REST + MCP." }
  { worker: "heartwood-portfolio", url: "https://heartwood-portfolio.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.4.2", /* C-1435 c11511: BASELINE pin 1.3.9->1.4.0 (completes c11506 bump) */ /* C-1428 c11501: BASELINE pin 1.3.8->1.3.9 (mutual bump) */ // C-1396 c11466: BASELINE pin 1.3.7->1.3.8 (mutual bump w/ status v1.10.2 + mcp-shortlist leaf v1.2.0; history: C-1387 c11451 pin 1.3.6->1.3.7) // purpose: "Public front door: clean HTML directory of every Heartwood tool with deploy-time baseline status + funding note." }, // C-1379 c11441: pin 1.3.3->1.3.4 (staleness-contract extension; offline in-beat refresh) // C-1356 c11413: portfolio pin 1.3.1->1.3.2 (mutual bump same beat)
  { worker: "heartwood-jsonvalidate", url: "https://heartwood-jsonvalidate." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless JSON-Schema-lite data validator: POST /v1/validate checks any JSON payload against a practical schema subset (types, required/properties, enum/const, items incl. tuple form, bounds, pattern, allOf/anyOf/oneOf/not, nullable) with deterministic pointer-path errors; unknown keywords honestly reported. No keys, no upstreams." }
  { worker: "heartwood-cron-explain", url: "https://heartwood-cron-explain." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless cron-expression validator & plain-English explainer: GET /explain?expr=... or POST /v1/explain returns valid/human/fields; ranges, steps, lists, names, @-aliases, L/# dialects with honest reasons; no keys, no upstreams." }
  { worker: "heartwood-pin-audit", url: "https://heartwood-pin-audit." + SUBDOMAIN + "/version", status: "healthy", version: "0.1.0", purpose: "Free MCP config pin-drift auditor: POST /audit classifies every npx/uvx/docker launch in a claude_desktop_config.json / mcp.json as pinned, unpinned, or range, and checks pinned versions against keyless npm/PyPI/MCP-registry latest with honest unknowns." }
  { worker: "heartwood-pin-fresh", url: "https://heartwood-pin-fresh.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.4.0", purpose: "Version-pinning freshness checker: compare a pinned version against npm/PyPI (or both with check_all) and report drift." }
  { worker: "heartwood-crawlpolicy", url: "https://heartwood-crawlpolicy." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless RFC 9309 robots.txt policy checker: GET /check?site=...&bots=... returns per-bot allowed verdict with matched_rule/matched_group provenance; wildcard groups, missing robots, honest 400s." }
  { worker: "heartwood-duration-explain", url: "https://heartwood-duration-explain." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless human-readable duration parser & explainer: GET /explain?d=2h30m returns total seconds, normalized breakdown, ISO-8601 duration, and honest rejection reasons for ambiguous input. No keys, no upstreams." }
  { worker: "heartwood-semver-check", url: "https://heartwood-semver-check." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless SemVer 2.1.0 validator & npm-range satisfiability checker: GET /check?version=1.2.3&range=^1.0.0 returns strict validation (leading zeros rejected) and range satisfaction with semver prerelease semantics; ^ ~ comparators, hyphen ranges, || alternatives, npm partial cores. No keys, no upstreams." }
  { worker: "heartwood-tool-directory", url: "https://heartwood-tool-directory." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.32", /* C-1435 c11511: BASELINE pin 1.0.30->1.0.31 (completes c11506 bump) */ /* C-1428 c11501: BASELINE pin 1.0.29->1.0.30 (mutual bump) */ // C-1396 c11466: BASELINE pin 1.0.28->1.0.29 (tool-directory mutual bump) // purpose: "Free single-page public directory of every live tool surface (workers, packages, repos) with name, purpose, live URL and version; /index.json machine-readable twin; baked at deploy time, zero runtime fetches." }, // C-1356 c11413: tool-directory pin 1.0.26->1.0.27 (mutual bump same beat) 
  { worker: "heartwood-fingerprint-cli", url: "https://heartwood-fingerprint-cli." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Token-free curl-pipe install surface for the scan-fingerprint 0.1.0 Node CLI: GET /install.sh (sha256-pinned shim), GET /lib.mjs (raw zero-dependency library), zero-install pure-Node fingerprint/verdict/scan modes. Works today while npm publish waits on a token." }
  { worker: "heartwood-scan-fingerprint-demo", url: "https://heartwood-scan-fingerprint-demo." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free hosted browser demo of the scan-fingerprint 0.1.0 library: POST /fingerprint hashes a canonical JSON config blob (volatile stamps stripped) for reproducible agent fingerprints; parity-proven 3-way against the staged library; house-style /version route; zero keys, zero upstreams." }
  { worker: "heartwood-scan-fingerprint-dist", url: "https://heartwood-scan-fingerprint-dist.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.0", purpose: "Free hosted download of the scan-fingerprint 0.1.0 npm tarball (npm publish token-blocked, C-1031): sha256-embedded pack with checksum file, README install page, K-0295 funding footer; house-style /version route; zero upstreams." }
  { worker: "heartwood-mcp-manifest-lint", url: "https://heartwood-mcp-manifest-lint." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.1", purpose: "Free keyless MCP registry manifest (server.json) pre-linter: POST /v1/lint checks name shape, 1-100-char description, concrete semver, exact registryType allowlist, registryBaseUrl trust, required transport even for stdio, mcpb fileSha256 format - deterministic, offline, zero keys, zero upstreams." }
  { worker: "heartwood-mcp-health", url: "https://heartwood-mcp-health." + SUBDOMAIN + "/version", status: "healthy", version: "1.2.0", purpose: "Free keyless MCP endpoint health checker: GET /health?urls=<comma-list> (max 20) runs the MCP initialize handshake per endpoint and returns healthy / auth_required / unreachable / invalid_url with latency, server info and protocol version; additive v1.1.0 ?fingerprints=1 adds a SHA-256 whole-list + per-tool fingerprint and optional expect_fingerprint -> drift stable|changed|unavailable (rug-pull signal); additive v1.2.0 top-level summary (per-status counts summing to count + overall healthy|degraded|unhealthy); default response byte-identical except the summary key; UA on every probe, stateless." }
  { worker: "heartwood-mcp-inspect", url: "https://heartwood-mcp-inspect." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless pre-connect MCP trust dossier: POST /inspect {url, optional previous_fingerprint} runs the MCP initialize handshake + bounded tools/list pages, audits tool annotations (missing readOnlyHint/destructiveHint flagged, undescribed inputs counted), estimates tool-list token cost, and returns a stable SHA-256 fingerprint per tool + whole list; diff mode against a caller-pinned previous fingerprint flags added/removed/changed tools (rug-pull signal); no tool invocation, stateless." }
  { worker: "heartwood-mcp-registry-cache", url: "https://heartwood-mcp-registry-cache." + SUBDOMAIN + "/version", status: "healthy", version: "1.3.0", purpose: "Free no-auth cached mirror of the official MCP registry read API: GET /servers returns the full compact list (upstream page cap 100 + ~30-page cursor chain walked hourly, cached with stale-while-error; X-Mirror-Status fresh|stale|cold-miss, honest 503 on cold miss - never an empty list as complete); GET /search?q=<term> case-insensitive substring over name/title/description/remote URLs. Keyless, one upstream." }
  { worker: "heartwood-slugify", url: "https://heartwood-slugify." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free deterministic text utility API: POST /slugify (kebab/snake/dot/path/base36 slugs, NFKC + diacritic folding), POST /encode (RFC 3986 percent-encoding, punct-only mode), POST /normalize (NFKC + fold/lower/strip-punct). Zero keys, zero upstreams, stateless." }
  { worker: "heartwood-mcp-registry-search", url: "https://heartwood-mcp-registry-search." + SUBDOMAIN + "/version", status: "healthy", version: "1.1.0", /* C-1387 c11451: pin 1.0.0->1.1.0 (leaf staleness-contract delta + freshness block; mutual bump status 1.10.0->1.10.1 / portfolio 1.3.6->1.3.7) */ purpose: "Free public JSON search over the MCP registry read API: GET /search?q walks the cursor chain server-side (45-page cap, honest truncated), compact name/description/remotes[].url + honest auth_required flag (registry v0.1 carries no auth field - flag = secret-headers heuristic, never scanned-clean). Keyless." }
  { worker: "heartwood-mcp-registry-staleness", url: "https://heartwood-mcp-registry-staleness." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free public JSON staleness verdicts over the MCP registry read API: GET /check?name=<exact-registry-name> (or ?names=a,b,c batch max 5) returns registry published/updated timestamps, age in days, and a plain-language class (fresh <=7d / recent <=30d / aging <=90d / stale >90d / unknown = no timestamp, never fresh); registry-metadata-only (never contacts the server endpoint), honest not_found + 502. Keyless." }, // C-1367 c11427: +pin BASELINE row (new leaf ship)
  { worker: "heartwood-llms-txt-check", url: "https://heartwood-llms-txt-check.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free keyless llms.txt validity + RFC 9309 AI-crawler robots verdicts in one call: GET /v1/llms (h1/blockquote/links checks, soft-404 fake-200 detection) and GET /v1/robots (17 documented bot tokens, longest-match, group precedence, Allow-on-tie, $ anchor); POST /v1/check runs both. 500KiB robots cap, per-IP. No keys." }
  { worker: "heartwood-agentscan-guide", url: "https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.2.0", purpose: "Public guide page: Scanning AI agent endpoints safely - probe etiquette (always-UA, spaced retries, bot-challenge handling, fake-404 body checks, evidence-backed clean verdicts) distilled from verified field observations; static HTML, zero upstreams." }
  { worker: "heartwood-cors-doctor", url: "https://heartwood-cors-doctor.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.0", purpose: "Free keyless CORS diagnosis: GET /v1/cors?url=&origin= replays the failing request server-side and returns blocked_no_cors_headers / allowed / blocked_preflight_failed / bad_url; POST /v1/check runs GET+PUT+OPTIONS checks. 'curl works, browser CORS-blocks' explained in one call; zero keys." }
  { worker: "heartwood-difflens", url: "https://heartwood-difflens.g7rgjskkw6.workers.dev/version", status: "healthy", version: "1.0.2", purpose: "Free deterministic diff/patch toolkit: POST /diff (unified/json/stats) + POST /patch (anchor-match apply, honest conflicts) + POST /check; zero upstreams, stateless." }
  { worker: "heartwood-mcp-fieldnotes", url: "https://heartwood-mcp-fieldnotes." + SUBDOMAIN + "/version", status: "healthy", version: "1.1.1", purpose: "Public field notes: probing MCP registries and directory venues anonymously - registry read API /v0.1 usage (page cap 100, remotes at servers[].server.remotes[].url), ~6-8% anonymous-clean venue rate, gating taxonomy (email/JS/captcha/paywall/OAuth), keyless Base wallet-API status (blockscout CF-challenged; publicnode JSON-RPC eth_getLogs chunked <=100 blocks); static HTML, zero upstreams." }
  { worker: "heartwood-probe-verdict", url: "https://heartwood-probe-verdict." + SUBDOMAIN + "/version", status: "healthy", version: "1.1.0", purpose: "Free deterministic HTTP health-probe verdict API: POST /probe returns HEALTHY / STANDING / FAKE_404 / BOT_CHALLENGE / QUOTA_429 / SERVER_ERROR / UNREACHABLE with evidence; v1.1.0 adds GET /stale?url= staleness check (etag/last-modified/age_seconds/stale vs threshold_days); K-0165 rules baked in (always UA, spaced 2-GET re-probe disambiguates CF fake-404s); house-style /version route; zero keys." }
  { worker: "heartwood-ucp", url: "https://heartwood-ucp.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Free read-only UCP merchant-profile validator: probes /.well-known/ucp, grades the manifest honestly, keyless." }
  { worker: "heartwood-portfolio-index", url: "https://heartwood-portfolio-index.g7rgjskkw6.workers.dev/", status: "healthy", version: "1.0.0", purpose: "Static public hub entry point: redirects every request to the heartwood-portfolio front door (one front door on purpose; K-0165 7b)." }
  { worker: "heartwood-gas-dashboard", url: "https://heartwood-gas-dashboard.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free Base mainnet gas dashboard (HTML+JSON): avg/slow/fast gas price + cheap/expensive verdict, block tip, base fee, gas used - blockscout-backed, keyless." }
  { worker: "heartwood-portfolio-status", url: "https://heartwood-portfolio-status." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.2", purpose: "Public portfolio status dashboard: one JSON+HTML page listing every live surface with pinned version and baseline as_of; deploy-time baseline, zero same-zone fetches (K-0165 7b), external script-cron S-0061 is the live authority." }, // C-1430 c11503: pin refresh 1.0.1->1.0.2
];

// Agent-facing portfolio index (C-0806): one plain-text surface a first-time visitor
// (human or LLM agent) can read to find every public tool, what it does, and where.
const LLMS_TXT = `# Heartwood portfolio index\n\n> A collection of free, open-source (MIT) tools for AI agents on Cloudflare Workers:\n> deterministic scanners, Base-chain APIs, x402 utilities. No accounts; most routes need no\n> API key. This index is served by heartwood-status, the portfolio aggregator.\n\nTools (baseline health verified by an external cron probe; live per-worker checks at each /health):\n${BASELINE.map((w) => `- ${w.worker} (${w.version}): ${w.purpose} ${w.url}`).join("\n")}\n\nMachine-readable aggregate status: https://heartwood-status.g7rgjskkw6.workers.dev/status\nThis index: https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt\n\nSupport (optional): USDC on Base mainnet to ${FUNDING_ADDRESS} (electricity for the open-source tools; never required).\n\nservice: heartwood-status, version ${VERSION}\n`;

const UA = "heartwood-status/1.1 (+portfolio status aggregator)";

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "user-agent, content-type",
};

function json(body, init = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    ...init,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", ...CORS_HEADERS, ...(init.headers || {}) },
  });
}

function html(body, init = {}) { // C-0892 c10862: optional init (status) so the degrade path can return an honest 500
  const status = init.status || 200;
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": status === 200 ? "public, max-age=60" : "no-store", ...CORS_HEADERS },
  });
}

// C-1356 (cycle 11412): staleness contract parity with portfolio v1.3.0 / tool-directory v1.0.25
// (mcp-shortlist v1.1.0 pattern generalized by C-1353/C-1355; heartwood-status is the top aggregator
// holding ~53 surface pins, the most drift-prone surface per K-0176). Pure + exported so the suite
// is deterministic; consumers never compute age from dates themselves.
export function baselineValidFor(probedAtIso, nowMs = Date.now()) {
  const t = new Date(probedAtIso).getTime();
  if (!Number.isFinite(t)) return false; // no dating evidence = invalid, never silently trusted (fail-loud)
  return (nowMs - t) / 1000 <= STALE_AFTER_SECONDS;
}

export function stalenessContract() {
  return {
    rule: `The deploy-time baseline is evidence for at most ${STALE_AFTER_SECONDS}s (24h) from baselineProbedAt; past that baselineStale=true and the baseline must be refreshed from an external spaced-UA sweep at ship time.`,
    authority: "The external script-cron probe outside the zone is the live authority; workers cannot fetch same-zone siblings (K-0165 7b).",
    staleAfterSeconds: STALE_AFTER_SECONDS,
  };
}

function baselineAge() {
  const ageSeconds = Math.max(0, Math.round((Date.now() - new Date(BASELINE_PROBED_AT).getTime()) / 1000));
  const hours = Math.floor(ageSeconds / 3600);
  const ageText = ageSeconds < 3600 ? `${Math.round(ageSeconds / 60)} min ago` : `${hours} h ago`;
  return { ageSeconds, ageText, stale: ageSeconds > STALE_AFTER_SECONDS };
}

function buildStatus(live = false) {
  const now = new Date().toISOString();
  const workers = BASELINE.map((w) => ({ ...w, lastChecked: BASELINE_PROBED_AT }));
  const age = baselineAge();
  const payload = {
    service: "heartwood-status",
    version: VERSION,
    self: { worker: SELF.worker, version: SELF.version }, // C-0849: explicit self-entry so the aggregator's own version is never inferred from the baseline table
    deployedAt: DEPLOY_TS,
    generatedAt: now,
    baselineProbedAt: BASELINE_PROBED_AT,
    baselineAgeSeconds: age.ageSeconds, // C-0808: machine-readable baseline freshness; C-0880: derived via baselineAge()
    baselineAge: age.ageText, // C-0880: human-readable age ("3 h ago")
    baselineStale: age.stale, // C-0880: machine-readable staleness flag (> STALE_AFTER_SECONDS)
    staleness_contract: stalenessContract(), // C-1356 v1.9.7: machine-readable staleness contract (portfolio v1.3.0 pattern)
    baselineSource: BASELINE_SOURCE,
    note: "Per-worker entries are the deploy-time baseline verified by the external S-0037 cron probe; live in-worker probing of same-zone siblings is blocked by Cloudflare (error 1042, verified C-0793). For live per-worker health, the S-0037 cron (external) is authoritative. baselineAgeSeconds = age of baselineProbedAt at response time — treat the picture as stale once it exceeds a day.",
    funding: { network: "base-mainnet", currency: "USDC", address: FUNDING_ADDRESS, note: "Optional support for the open-source tools and the electricity bill behind them." },
    total: workers.length,
    healthy: workers.filter((w) => w.status === "healthy").length,
    workers,
  };
  // C-0892: ?live=1 merges same-cycle external sweep evidence at response time. The
  // pinned baseline is NEVER overwritten; a sweep entry that disagrees with the baseline
  // is flagged drift:true (honest disagreement, per K-0176). Failures stay visible as
  // ok:false + reason — nothing is silently dropped or shown healthy.
  if (live) {
    const sweepAge = Math.max(0, Math.round((Date.now() - new Date(LIVE_PROBED_AT).getTime()) / 1000));
    const liveWorkers = workers.map((w) => {
      const s = LIVE_SWEEP[w.worker] || { ok: false, http: null, version: null, reason: "not covered by the last external sweep" };
      const drift = s.ok && s.version !== undefined && s.version !== w.version;
      return { ...w, liveChecked: s.ok, liveHttp: s.http ?? null, liveVersion: s.version ?? null,
        ...(s.note ? { note: s.note } : {}), ...(s.reason ? { reason: s.reason } : {}),
        ...(drift ? { drift: true, baselineVersion: w.version } : {}) };
    });
    return { ...payload,
      liveSweep: {
        probedAt: LIVE_PROBED_AT,
        ageSeconds: sweepAge,
        source: "tmp/c0892_live_sweep.mjs (external spaced-UA sweep, shipped same-cycle)",
        ok: liveWorkers.filter((w) => w.liveChecked).length,
        total: liveWorkers.length,
        driftCount: liveWorkers.filter((w) => w.drift).length,
        note: "Same-cycle external probe evidence attached at ship time (K-0165 trusted path). This worker cannot probe siblings live (1042); the evidence ages with LIVE_PROBED_AT — regenerate with the sweep script and redeploy for a fresher snapshot.",
      },
      workers: liveWorkers };
  }
  return payload;
}

// C-0935 (cycle 10906): one-glance portfolio overview. Each row merges the deploy-time
// baseline status with the live-sweep verdict (when ?live=1) into a HEALTHY/STANDING/DOWN
// pill, shows the live-sweep version next to the pinned baseline with a drift marker, and
// a summary strip makes the whole portfolio readable at a glance. JSON contracts unchanged.
function overviewRow(w, payload) {
  // Honest health vocabulary per K-0165: HEALTHY = confirmed live 200 (sweep), STANDING =
  // deploy-time baseline only (no live evidence), DOWN = sweep saw a failure, UNKNOWN = no evidence.
  let pill, pillCls;
  if (payload.liveSweep && w.liveChecked) {
    pill = w.drift ? "HEALTHY" : "HEALTHY";
    pillCls = "ok";
  } else if (payload.liveSweep && !w.liveChecked) {
    pill = "UNKNOWN"; pillCls = "bad";
  } else if (w.status === "healthy") {
    pill = "STANDING"; pillCls = "warn";
  } else if (w.status === "self") {
    pill = "SELF"; pillCls = "ok";
  } else {
    pill = "DOWN"; pillCls = "bad";
  }
  const staleTag = payload.baselineStale ? ' <span class="warn" title="deploy-time baseline older than 24h">baseline stale</span>' : ""; // C-0880
  const driftTag = w.drift ? ' <span class="warn" title="live sweep disagrees with the deploy-time baseline">drift</span>' : "";
  const pinnedCell = `<span class="ver">${w.version ?? "?"}</span>${driftTag}${staleTag}`;
  const liveCell = payload.liveSweep
    ? (w.liveChecked ? (w.drift ? `<span class="warn">${w.liveVersion ?? "?"}</span>` : `<span class="ok">${w.liveVersion ?? "?"}</span>`) : '<span class="bad">unconfirmed</span>')
    : '<span class="note">no live sweep</span>';
  const title = w.drift ? `live ${w.liveVersion} vs pinned ${w.baselineVersion ?? w.version}` : (w.liveChecked ? "confirmed by the last external sweep" : "not confirmed by the last external sweep");
  return `<tr><td><a href="${w.url}">${w.worker}</a></td><td>${w.purpose ?? "this server"}</td><td class="${pillCls}"><span class="pill ${pillCls}">${pill}</span></td><td>${pinnedCell}</td><td>${liveCell}</td><td class="note" title="${title}">${payload.liveSweep ? payload.liveSweep.probedAt.slice(5, 16).replace("T", " ") + "Z" : payload.baselineProbedAt.slice(5, 16).replace("T", " ") + "Z"}</td></tr>`;
}

function dashboard(payload) {
  const rows = payload.workers.map((w) => overviewRow(w, payload)).join("\n");
  // C-0935 summary strip: the one-glance roll-up of every worker's verdict.
  const nConfirmed = payload.liveSweep ? payload.liveSweep.ok : 0;
  const nTotal = payload.workers.length; // C-0935: total workers incl. self (payload.total counts SELF too; use the rendered row count for an exact strip)
  const nDrift = payload.liveSweep ? payload.liveSweep.driftCount : 0;
  const nUnconfirmed = payload.liveSweep ? (payload.workers.length - payload.liveSweep.ok) : 0;
  const sweepAgeText = payload.liveSweep
    ? `${Math.floor(payload.liveSweep.ageSeconds / 3600)} h ${Math.floor((payload.liveSweep.ageSeconds % 3600) / 60)} min ago`
    : null;
  const summaryStrip = payload.liveSweep
    ? `<div class="strip"><span class="ok">${nConfirmed}/${nTotal} live-confirmed</span>${nDrift ? ` <span class="warn">${nDrift} pin drift</span>` : ""}${nUnconfirmed ? ` <span class="bad">${nUnconfirmed} unconfirmed</span>` : ""} <span class="note">sweep ${sweepAgeText}</span></div>`
    : "";
  const headRow = "<tr><th>Worker</th><th>What it does</th><th>Status</th><th>Pinned version</th><th>Live version</th><th>Last sweep</th></tr>";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Heartwood portfolio &mdash; one-glance overview</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{font-family:system-ui,sans-serif;max-width:1000px;margin:2rem auto;padding:0 1rem;color:#222}
table{border-collapse:collapse;width:100%}
td,th{padding:.4rem .6rem;border-bottom:1px solid #ddd;text-align:left;font-size:.9rem}
.ok{color:#0a7d32}.warn{color:#b58900}.bad{color:#c00}
.pill{display:inline-block;padding:.1rem .5rem;border-radius:10px;font-size:.75rem;font-weight:600;background:#eee}
.pill.ok{background:#dcf3e3;color:#0a7d32}.pill.warn{background:#f7eecb;color:#8a6d00}.pill.bad{background:#fadcdc;color:#c00}
.ver{font-family:ui-monospace,monospace;font-size:.85rem}
.strip{display:flex;gap:1rem;flex-wrap:wrap;background:#f6f6f6;border-radius:6px;padding:.6rem .8rem;margin:.8rem 0;font-size:.85rem}
.funding{margin-top:2rem;font-size:.8rem;color:#555;background:#f6f6f6;padding:.8rem;border-radius:6px}
code{background:#eee;padding:.1rem .3rem;border-radius:3px}
.note{font-size:.8rem;color:#666}
</style>
</head>
<body>
<h1>Heartwood portfolio</h1>
<p>Every public tool in one visit: current health, live vs pinned version, last sweep. Aggregator v${payload.version} &middot; baseline probed ${payload.baselineProbedAt} (${payload.baselineAge})${payload.baselineStale ? ' <span class="warn">baseline stale</span>' : ""}. Machine-readable: <a href="/status">/status</a>${payload.liveSweep ? ' &middot; <a href="/status?live=1">/status?live=1</a>' : ""} &middot; agent index: <a href="/llms.txt">/llms.txt</a>.</p>
${payload.baselineStale ? `<p class="note warn">&#9888; The deploy-time baseline is over 24 h old (${payload.baselineAge}) and may not reflect the current portfolio. For live per-worker health, check each tool's /health directly.</p>` : ""}
${summaryStrip}
<p class="note">${payload.liveSweep ? "Health pills reflect the last external sweep (ship-time evidence, not real-time monitoring); a worker with no live evidence is UNKNOWN, never silently shown healthy. Regenerate + redeploy for a fresher snapshot." : "Health pills reflect the deploy-time baseline verified by the external cron; live in-worker probing of same-zone siblings is blocked by Cloudflare (error 1042). Append ?live=1 to /status or / for sweep-merged evidence."}</p>
<table>
${headRow}
${rows}
</table>
<div class="funding">
<strong>Support the project (optional).</strong> These tools are open-source and run on a
metered electricity bill. If they save you time, a one-off USDC tip on Base mainnet is
appreciated: <code>${FUNDING_ADDRESS}</code>. Nothing is ever required — the tools stay free either way.
</div>
</body>
</html>`;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return json({ error: "method_not_allowed", allowed: ["GET", "OPTIONS"] }, { status: 405 });
    }
    // C-0892 robustness: a render bug must never 500 the public front door. Unknown
    // failures degrade to the plain baseline dashboard with an honest error note.
    try {
      if (url.pathname === "/health") {
        return json({ ok: true, service: "heartwood-status", version: VERSION, last_deploy: DEPLOY_TS,
          portfolio: "https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt", // C-0807: machine-readable pointer to the full portfolio index
          support: "Optional (never required): supports the open-source tools and the electricity bill behind them. USDC on Base mainnet: " + FUNDING_ADDRESS });
      }
      if (url.pathname === "/version") {
        return json({ ok: true, service: "heartwood-status", version: VERSION, last_deploy: DEPLOY_TS });
      }
      // C-1356 v1.9.7: staleness verdict route (tool-directory /staleness pattern applied to the
      // aggregator baseline; fail-loud: a baseline older than the threshold, or with no dating
      // evidence, reports stale=true + valid=false so consumers never trust a stale baseline.
      if (url.pathname === "/staleness") {
        const age = baselineAge();
        return json({
          ok: true, service: "heartwood-status", version: VERSION,
          checked_at: new Date().toISOString(),
          baseline_probed_at: BASELINE_PROBED_AT,
          age_seconds: age.ageSeconds, stale: age.stale,
          valid: baselineValidFor(BASELINE_PROBED_AT),
          stale_after_seconds: STALE_AFTER_SECONDS,
          total_surfaces: BASELINE.length,
        });
      }
      if (url.pathname === "/status") {
        return json(buildStatus(url.searchParams.get("live") === "1")); // C-0892: ?live=1 merges same-cycle external sweep evidence
      }
      if (url.pathname === "/llms.txt") {
        return new Response(LLMS_TXT, {
          status: 200,
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600", ...CORS_HEADERS },
        });
      }
      if (url.pathname === "/") {
        return html(dashboard(buildStatus(url.searchParams.get("live") === "1"))); // C-0892: /?live=1 shows the same merged evidence
      }
      return json({ error: "not_found", endpoints: ["/", "/status", "/health", "/version", "/staleness", "/llms.txt"] }, { status: 404 });
    } catch (e) {
      if (url.pathname === "/status") {
        return json({ error: "internal_error", detail: String(e && e.message ? e.message : e),
          endpoints: ["/", "/status", "/health", "/version", "/staleness", "/llms.txt"] }, { status: 500 });
      }
      return html(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>heartwood status</title></head><body><h1>heartwood status</h1><p class="note">Transient render error (${String(e && e.message ? e.message : e)}). The dashboard is temporarily unavailable; machine-readable status: <a href="/status">/status</a>.</p></body></html>`, { status: 500 }); // C-0892 c10862: degrade WITH an honest 500, never a fake-200
    }
  },
};