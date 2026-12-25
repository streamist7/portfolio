# Portfolio V2 — Architecture, Governance & Operations

## Baseline & Evolution
- **Production V1 Baseline (`main`)**: `0eb1dfa006c83477fb003ff0559289bb302a661c` (single HTML file, runtime raw GitHub README fetch, positional career/case arrays).
- **V2 Development Branch**: `refactor/portfolio-v2` (PR #1).
- **Previous Takeover Checkpoint**: `79847714049aecbd5bf45e90908ec97a26e74568`.

## Architecture
- **Single Source of Truth**: `data/portfolio.json` stores all verified bilingual (KR/EN) career history (6 stages / 10 organizations), 7 structured 8-part case studies, 6 core expertise domains, Product & Technology specifications, academic/civic foundation, and public document links.
- **Zero-Dependency Static Sync**: `scripts/sync-content.mjs` synchronizes `data/portfolio.json` into:
  1. `index.html` (semantic Korean no-JS fallback `<main id="top">` + embedded `<script type="application/json" id="portfolio-data">`), removing all runtime remote fetches.
  2. `README.md` (clean bilingual GitHub repository overview).
- **Stable Identifiers**: Positional indices replaced with semantic IDs (`career-*`, `case-*`, `skill-*`, `tech-*`, `doc-*`) while preserving backward-compatible `#work-1`..`#work-7` anchor lookup.
- **Accessibility & Modern Web Standards**:
  - `<meta name="color-scheme" content="light dark">` + FOUC-free inline theme initializer + cross-tab `storage` sync.
  - ARIA `tablist` / `tab` / `tabpanel` with `hidden="until-found"` and `beforematch` find-in-page auto-reveal, plus `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation.
  - Single-row scrollable tabs, WCAG contrast on Navy/White/Blue/Neutral Gray palette, print styles, and `prefers-reduced-motion`.

## Career Document System (8 Bilingual Documents)
- Built from the same `data/portfolio.json` via `scripts/build-docs.mjs` (headless Chromium PDF rendering):
  1. **Professional Resume (KR / EN)**: ~2 pages, ATS-friendly.
  2. **Professional CV (KR / EN)**: ~6–8 pages, comprehensive 10-organization record.
  3. **Professional Portfolio (KR / EN)**: 12-slide landscape executive deck integrating C-Level, Real Estate, and Strategy cases.
  4. **Product & Technology Portfolio (KR / EN)**: 7-slide landscape deck with architecture diagram, AI workflow split, and QA evidence.
- **Public vs. Submission Separation**:
  - `docs/public/*.pdf` contains **Public Editions** strictly scrubbed of personal phone, email, DOB, residential district, and excluded ventures.
  - Full **Submission Editions** and editable HTML sources are maintained locally outside the public repository.

## Automated Verification
1. **Static & PII Guard (`.github/workflows/validate.yml`)**:
   - JS syntax check (`assets/portfolio.js`, `scripts/sync-content.mjs`, `scripts/build-docs.mjs`)
   - Content synchronization check (`index.html` & `README.md` vs `data/portfolio.json`)
   - Duplicate HTML ID check, bilingual completeness check, local asset & PDF existence check
   - Automated PII & confidential keyword leak blocklist
2. **Browser Regression (`.github/workflows/browser.yml`)**:
   - Playwright Chromium tests verifying remote-fetch isolation, KR/EN & Light/Dark persistence, all 10 organizations, 7 cases with keyboard navigation, legacy/semantic anchors, HTTP 200 on all 8 public PDFs, 390px mobile & 768px tablet overflow, console error freedom, and no-JS fallback.
