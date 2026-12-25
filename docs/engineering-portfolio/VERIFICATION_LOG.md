# Engineering & Technology Portfolio — Internal Verification & Provenance Log

> **Internal Use Only**: This log records commit references, CI run IDs, verification boundaries, and provenance separation between prior ChatGPT repository inspections and direct Antigravity environment checks. None of these internal identifiers are exposed in the external submission PDFs.

## 1. Provenance & Verification Boundary
- **Direct Antigravity Verification (2026-12-25)**:
  - `streamist7/portfolio` synced to latest `main` (`f5e9955`).
  - Existing reference portfolios visually rendered and inspected: `Portfolio_Strategy_20260714.pdf`, `Portfolio_CLevel_20260714.pdf`, `Portfolio_RealEstate_20260714.pdf`.
  - DaruDesk public QA URL `https://darudesk.flairseed.com/` verified live (`HTTP 200`, Cloudflare Pages).
  - Direct GitHub API read access to the 4 private project repositories (`streamist7/asset-one`, `streamist7/darudesk`, `streamist7/football-sim`, `streamist7/twine-app`) returned `HTTP 403 Resource not accessible by integration` under this environment's scoped GitHub token.
- **Prior ChatGPT Repository Inspection (User-Provided Verified Dossier)**:
  - All repository-internal commit hashes, module paths, test counts, and maturity states below are sourced strictly from the user-supplied ChatGPT repository audit dossier and were NOT re-executed by Antigravity in this session.

## 2. Per-Project Verification Record

### 2.1 Asset One (`streamist7/asset-one`)
- **Inspected Commit**: `25a248fddcacd7f06420b56665081a0e24b041e7`
- **QA Record Date**: 2026-12-13
- **Verified QA**: 38/38 PASS on real remote Supabase environment (Auth, BFF, JWT/JWKS, RLS, synthetic contract OCR/review/registration, remote ledger). Executed on synthetic data; temporary QA resources cleaned up.
- **Key Paths**: `apps/web`, `services/api`, `supabase`, `tools`, `design`, `examples`.
- **Maturity & Limits**: Web MVP on synthetic data merged for A/B domains. Pre-DD web features, production deployment, live customer data, and long-term PF/development modules are NOT complete. Data model illustrated explicitly as a *Conceptual Data Model* (physical column/cardinality not assumed).

### 2.2 DaruDesk (`streamist7/darudesk`)
- **Inspected Commit**: `3cdff7dafcfa7da6275ad21134244e7534931cf3`
- **URLs**: `https://darudesk.flairseed.com/` (HTTP 200 verified by Antigravity), `https://darudesk.pages.dev/` (QA).
- **CI Record**: GitHub Actions CI #37 (Run `47729383535`, source `126287c`).
- **Verified QA (Separated by Suite — Never Summed)**:
  - Unit suites: `30/30 PASS` and `49/49 PASS`
  - Cross-browser: Chromium, WebKit, Firefox
  - Document structure: Poppler verification
  - Security & upload checks
  - Dual-host checks: `252/252 PASS` and `15/15 PASS`
- **Scope & Limits**: 20 tools (8 Image + 12 PDF; OCR included without double counting), 46 KR/EN pages. PDF OCR caps: 1 file, ≤25 MiB, ≤200 pages, ≤10 OCR pages/job; skips pages with existing text; conservatively rejects/restricts encrypted, signed, and form PDFs; no partial-region OCR on mixed pages; JPEG re-encoding on Image→PDF. QA `noindex` active; no commercial launch, auth, or billing. Browser-internal processing reduces transfer exposure but does not guarantee malicious PDF sanitization.

### 2.3 PITCH11 (`streamist7/football-sim`)
- **Inspected Commit**: `494cd768d8f24730f30074df9def02d709445ff1`
- **Core Modules**: `src/engine.js`, `src/planner.js`, `src/geometry.js`, `src/random.js`, `src/game-model.js`, `src/league-schedule.js`, `src/match-preparation.js`, `src/shot-engine.js`, `src/referee-core.js`, `src/offline-match-engine.js`, `src/shared-fixture-session.js`, `src/shared-match-clock.js`, `alpha/access.js`, `alpha/worker.js`, `ops/queue.js`, `ops/season-rehearsal.js`, `scripts/report-tactical-balance.js`. (Zero external npm dependencies in core engine.)
- **Verified Scope (Separated)**:
  - Standalone BOT practice league: 8 teams, 56 matches (`localStorage`, isolated from official records).
  - Observed UI: 20-club league management, 190/190 fixtures, scorelines, attacking/defensive formations, 11 starters + 5 subs, team training, season progression.
- **Maturity & Limits**: Protected Alpha Worker (Cloudflare Workers + D1 + Access JWT) and standalone practice build. 28-day season partially feature-flagged. Production D1 migration, secret activation, commercial operation, live users, and revenue are NOT complete. Pitch diagram is explicitly labeled a *Conceptual Spatial Model* with no invented physics equations or probability distributions.

### 2.4 Twine (`streamist7/twine-app`)
- **Inspected Commit**: `c7f73b658253c1bbdd24052f35306f787e33f49f` (README baseline 2026-10-02; `docs/DEV_STATUS.md`).
- **Verified Scope (Separated by Revision/Branch)**:
  - RLS pre-approval check (DEV): unapproved requester direct queries to Space and Membership returned 0 rows each (specific condition, not a full security audit).
  - Real device & MLS (earlier source `09a2ab8`): Samsung device + emulator MLS initial connection, bidirectional messaging, reconnect/history retention, Foreground Realtime PASS, Android Push E2E, Samsung keyboard/chat UI.
  - Branch offline CI (2026-10-02, branch `codex/production-review-followup-5a9b2a1`, commit `56cef65`, PRs 2–6 merged): `151/151 PASS` (explicitly NOT framed as full current `main`).
  - Playwright mocks: 2-account OTP, invite, approval, logout, session retention across `390×844`, `320×568`, `1280×800`.
  - PGlite isolated migration & RLS tests (distinct from remote DB concurrency).
  - Push workers (2026-10-01): Send Worker 1m, Receipt Worker 5m, initial backlog 3/3 (Expo Receipt ≠ guaranteed on-screen display).
- **Maturity & Limits**: Full RPC security audit, long-term stability, disaster recovery, and commercial launch are NOT complete. MLS internal cryptographic primitives are not assumed or fabricated.
