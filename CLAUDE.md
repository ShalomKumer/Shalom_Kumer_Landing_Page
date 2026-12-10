# Portfolio landing site

Bilingual (Hebrew default, English under `/en/`) static site built with Astro. It shows the systems the
owner built, to prospective clients. Approved design: "Editorial Grid" (light background, giant headings,
thin grid lines, square corners, one cobalt accent). Do not change the design language without approval.

- The owner's iron rules apply; their status is tracked in [docs/compliance.md](docs/compliance.md).
- Verify before every commit: `npm run verify` (licence check, type check, build).
- Architecture: `components/ui` know no content; `components/sections` compose them; text lives in
  `src/i18n`, `src/data` and `src/content`; logic lives in `src/lib`; pages are thin wrappers over `src/views`.
- All visual values come from `src/styles/tokens.css`. Use logical CSS properties (RTL and LTR).
- No inline styles or scripts: the CSP in `public/_headers` forbids them.
- `site.draft` in `src/data/site.ts` (noindex and the draft note on legal pages) stays `true` until every
  placeholder and sample entry is replaced. `site.showDraftBanner` only controls the yellow top banner.
- Git: work on a feature branch, Conventional Commits, no commit or push without the owner's request.
