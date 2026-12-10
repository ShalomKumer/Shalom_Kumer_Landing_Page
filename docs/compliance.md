# Compliance

Engineering status of the owner's iron rules for this site. This is not legal advice; what the law
requires is for the owner's lawyer to say. Status values: _Met_, _Partial_, _Gap_, _Not yet_, _N/A_.

The site is static: no server code, no database, no accounts, no forms, no cookies, no third-party scripts.

## Law, privacy and consent

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 1 | Privacy, terms and cookies pages match the site | Partial | `src/content/legal/{he,en}`; text matches current behaviour but is a draft | Read the pages against this table | Lawyer review before launch |
| 2 | Cookie consent before anything non-essential | Met | No cookies, storage, analytics or third-party scripts exist | DevTools: Application and Network show same-origin only | Re-open before adding analytics |
| 3 | Notice at every data form | N/A | No forms | `grep -r "<form" src` is empty | - |
| 4 | Collect only needed data | Met | Nothing is collected or stored | Same as rule 2 | - |
| 5 | Delete-account button | N/A | No accounts | - | - |
| 6 | Tracking and third-party embeds checked | Met | No embeds; fonts self-hosted; WhatsApp and calendar are plain links (including the floating WhatsApp button), disclosed in the footer note | Network tab on page load | Re-check when videos are added (self-host, no YouTube embed) |
| 7 | Real business details before launch | Partial | Real name, phone, WhatsApp and email in `src/data/site.ts`. No registered business exists, so the footer shows the personal name only and no address is published; `draft: true` keeps `noindex` and the draft note on the legal pages; the yellow banner is hidden (`showDraftBanner: false`) | Read `src/data/site.ts` | Owner to ask a lawyer or accountant whether offering these services requires registering a business and what must appear on the site; then update `business` and turn `draft` off |
| 8 | Minimum age | N/A | No accounts or age-restricted content | - | - |

## Honesty

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 9 | No fake reviews or unsupported claims | Partial | Testimonials section renders only real entries (list is empty); sample systems carry a "Sample" badge | `src/data/testimonials.ts`; search content for `sample: true` | Replace samples and draft service/FAQ text before launch |
| 10 | Refund policy before first charge | N/A | No payments | - | - |
| 11 | Affiliate links disclosed | N/A | No affiliate links | - | - |
| 12 | Payments via hosted checkout | N/A | No payments | - | - |
| 13 | Moderation of visitor text | N/A | No visitor-submitted content | - | - |

## Accessibility (WCAG 2.1 AA)

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 14 | Colour contrast | Met | Token pairs calculated: ink 18.1:1, muted 8.5:1, accent 6.2:1, text on accent 6.5:1, warning badge 6.4:1; control edges use the ink colour. Dark footer: text 18.1:1, muted 10.8:1, hover accent 8.5:1. Floating WhatsApp button: the white glyph on the official green is 1.98:1 (a brand mark, exempt as a logo), so the button has a dark-green ring at 7.3:1 and a text label for screen readers; the jump animation is disabled under `prefers-reduced-motion` | Recalculate when `tokens.css` colours change | - |
| 15 | Alt text and clear labels | Met | Screenshots get "Screenshot of the system <name>"; repeated buttons carry the system name for screen readers | Inspect `ProjectCard.astro`, `ProjectView.astro` | Write specific alt text per real screenshot |
| 16 | Keyboard operation, focus never lost | Partial | Links and native `<details>` only; visible focus ring; skip link | Tab through each page | Manual screen-reader pass (NVDA) not done yet |
| 17 | Accessibility statement with coordinator | Partial | `/accessibility/` and `/en/accessibility/`; coordinator details come from `site.ts` placeholders | Open the page | Real contact details (rule 7) |

## Server security

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 18 | Injection and XSS closed, CSP | Met | No user input; Astro escapes output; CSP in `public/_headers` allows same-origin only, no inline scripts or styles | `grep -c "<style\|<script" dist/**/*.html` is 0; response headers after deploy | Verify headers on the real host |
| 19 | HTTPS only with HSTS | Not yet | HSTS header is in `public/_headers`; HTTPS depends on the host | `curl -I` after deploy | At deploy |
| 20 | Rate limiting | N/A | No server routes; the CDN serves static files | - | - |
| 21 | No system errors shown | Met | Custom `404.astro`; no runtime code that can throw | Open an unknown URL after deploy | - |
| 22 | Sessions expire | N/A | No sessions | - | - |
| 23 | Double opt-in | N/A | No accounts | - | - |
| 24 | Bot protection on forms | N/A | No forms | - | - |
| 25 | Backups of customer data | N/A | No customer data; the source is in Git | - | - |

## Copyright and licences

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 26 | Open-licence fonts and icons, self-hosted | Met | Heebo (OFL-1.1) bundled from `@fontsource-variable/heebo`; licence in `licenses/`. Four icons (WhatsApp, phone, email, calendar) copied from Tabler Icons (MIT) into `src/assets/icons/`, inlined in the HTML, licence in `licenses/Tabler-Icons-MIT.txt`. The WhatsApp glyph is from Simple Icons (CC0-1.0, licence in `licenses/Simple-Icons-CC0-1.0.txt`) and is used only on links to WhatsApp | Network tab: fonts load from `/_astro/` | - |
| 27 | Images made by us or licensed | Not yet | No images yet; the favicon is our own | - | Client permission per screenshot before adding it |
| 28 | Dependency licence allow-list | Met | `scripts/check-licenses.mjs` runs inside `npm run verify`; the only shipped package is the font | `npm run check:licenses` | - |
| 29 | No copied code or assets | Met | All code written for this project; the inspiration site was used for layout ideas only | - | - |

## Shared devices

| # | Rule | Status | How it is met | How to check | Scheduled |
|---|------|--------|---------------|--------------|-----------|
| 30 | Nothing of a previous account remains | N/A | No accounts, no stored state | - | - |

## Not done yet (outside the iron rules)

- Deployed on Cloudflare Workers (static assets) at `shalom-kumer-landing-page.com`; the `workers.dev` URLs are disabled.
- Cloudflare setting to turn on by hand: SSL/TLS, Edge Certificates, Always Use HTTPS (plain `http://` is not redirected yet).
- No sitemap yet (canonical and `hreflang` URLs now use the production domain by default). Add one before `noindex` is removed.
- No Open Graph preview image.
