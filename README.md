# Shalom_Kumer_Landing_Page

Portfolio landing site: the systems I built, in Hebrew and English. Static site built with Astro.

## Commands

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Local preview at `http://localhost:4321` |
| `npm run verify` | Licence check, type check and production build |

## Adding a system

Add `src/content/projects/he/<slug>.md` and `src/content/projects/en/<slug>.md` with the same slug.
Fields are defined in `src/content.config.ts`. Put the screenshot next to the file and reference it in `cover`.

## Before launch

See [docs/compliance.md](docs/compliance.md). Contact and business details are in `src/data/site.ts`.
