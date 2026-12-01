# Hem & Hush Atelier (`next-tailor-editorial`)

An editorial static Next.js website for a bridal and formal wear alterations workroom, built on the Jamstacks Next.js starter. All sample business details are fictitious.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial home page: hero dress form, swing-tag guide prices, turnaround tape measure, fitting countdown teaser, workroom column, workroom hours with live open-now status, and `LocalBusiness` JSON-LD |
| `/alterations/` | Full AUD guide price list across four category pattern sheets, sticky category jump strip, turnaround mini tapes, rush chips, and pricing guide |
| `/fittings/` | 12→0 week countdown tape measure, interactive fitting-date planner docket, what-to-bring checklist, suit timing, turnaround & rush numerals, and FAQ |
| `/contact/` | Hosted Jamstacks enquiry form when `JAMSTACKS_SITE` is configured (or visible email fallback), plus work docket checklist, contact details and hours |
| `/404.html` | Static 404 page with unravelled spool artwork |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Public business name (`name`), meta description (`description`), `domain`, IANA `timeZone` (`Australia/Melbourne`), and `jamstacks.siteId` / `cdnUrl` |
| `content/business.ts` | Public email, optional phone (blank hides it), optional address (blank hides address & location sentence), weekly opening hours (empty hides hours & open-now chip), `hoursNote`, currency, and Contact copy |
| `content/alterations.ts` | `rushSurchargePercent`, `alterationCategories`, and `alterations` (guide prices, turnaround days, rush days, fitting counts, availability, featured flags) |
| `content/fittings.ts` | `weddingStages`, `plannerThresholds` (`latestStandardWeeks`, `minimumWeeks`), `suitStage`, and `whatToBring` |
| `app/page.tsx` | Home page composition and verbatim editorial copy (including `Hero.Heading` and `Hero.Introduction`) |
| `app/alterations/page.tsx`, `app/fittings/page.tsx`, `app/contact/page.tsx`, `app/not-found.tsx` | Route-specific headings, prose, FAQ items, and calls to action |
| `app/tailwind.input.css` | Light ("cutting table by day") and dark ("evening-wear workroom") palette tokens, pattern-paper & pinstripe textures, motion, and print styles |
| `components/art/*` | Bespoke inline SVG illustrations (dress form, tape measure, garment rail, pattern pieces, seam divider, workroom still life, fitting bag, unravelled spool, icons) |
| `lib/hours.ts`, `lib/planner.ts` | Opening-hours boundary/DST logic and calendar-safe fitting-date planner |
| `lib/structured-data.ts` | `LocalBusiness` (`Tailor`) JSON-LD with `hasOfferCatalog` and `openingHoursSpecification` derived from content |

### Common owner edit

To update an alteration's price or pause availability, edit its entry in `content/alterations.ts` (for example, changing `bridal-bustle`'s `priceFrom` or setting `available: false`, `featured: false`, and an `availabilityNote`). Run `npm run check` to validate IDs, ranges, featured count, and structured data.

## Fonts and licences

Self-hosted via npm (`@fontsource`):

- **Castoro Titling** (`@fontsource/castoro-titling`) — SIL Open Font License 1.1
- **Castoro** (`@fontsource/castoro`, regular & italic) — SIL Open Font License 1.1
- **Xanh Mono** (`@fontsource/xanh-mono`, regular & italic) — SIL Open Font License 1.1

## Local preview and checks

Requires Node 24+ and npm.

```sh
npm ci
npm run dev        # local dev server
npm run check      # unit tests, Next.js typecheck, static export build
npm start          # preview static export from out/
```

To verify project-path builds and configured Contact embeds:

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview JAMSTACKS_SITE=site_demo npm run build
npm start -- --base /preview --port 3000
```

Gallery metadata and screenshots live in the removable `jamstacks/` folder and are checked separately with:

```sh
node --test jamstacks/config.test.mjs
```

After reviewing the initial build, remove `plan/` and `.claude/skills/` if no longer needed.
