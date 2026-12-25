# Portfolio v2

## Baseline
Main commit: `0eb1dfa006c83477fb003ff0559289bb302a661c`. Existing static HTML renders bilingual README content at runtime, with career atlas SVGs, theme controls, expandable career entries and four case views.

## Scope
Retain the existing repository and project URL `/portfolio/`. Preserve visual identity, bilingual content, theme controls, responsive artwork and existing anchors. Do not publish new personal or employer material without clearance.

## Architecture
Prefer build-time static HTML from structured bilingual content. Evaluate Astro against a dependency-free static generator before migration. Remove runtime dependence on raw main-branch README. Replace positional case and career arrays with stable identifiers. Keep README as repository overview, not a required runtime API. Separate presentation, content and assets. No backend or database required.

## Information architecture
Home; career timeline; selected project case studies; product and technology; research; approved documents; contact links. Case studies distinguish context, role, decision, execution and evidenced outcomes. No invented metrics or unverified links.

## Acceptance criteria
- Existing anchors and language query links remain usable.
- Korean and English content render without remote fetch; no-JS content remains readable.
- Theme, keyboard navigation, responsive layout and case navigation work.
- All local assets and links resolve under `/portfolio/`.
- Public content is reviewed for disclosure; no private data or credentials.
- Build and browser regression checks pass before merge; verify deployed site after release.

## Release
Develop on refactor branch. Keep main unchanged until validation. Confirm Pages configuration separately; repository API access alone does not establish live deployment status.
