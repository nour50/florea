# floréa. — The Art of Cultivation

A portfolio concept for a fictional premium commercial greenhouse and wholesale
flower grower. **FLORÉA is not a real company.** No product, availability,
contact detail or inquiry on this site is real, and nothing a visitor enters is
transmitted anywhere.

Live (once deployed): <https://nour50.github.io/florea/>

Designed & developed by Nour.

---

## Stack

| | |
| --- | --- |
| Framework | React 19 + TypeScript, Vite 8 |
| Routing | React Router 7 (`createBrowserRouter`, lazy route chunks, scroll restoration) |
| Motion | GSAP 3 + ScrollTrigger (hero timeline, parallax, sticky cultivation story); a shared IntersectionObserver for reveal effects |
| Styling | Hand-written CSS with design tokens and fluid `clamp()` type; no UI framework |
| Fonts | Bodoni Moda + Hanken Grotesk, self-hosted variable WOFF2 (Latin subset), preloaded |
| Imagery | 75 freely licensed Wikimedia Commons photos (WebP, 800/1600 px), with procedural SVG botanical plates as the fallback |
| Lint | oxlint |

## Running locally

```bash
npm install
npm run dev        # http://localhost:5173/florea/
npm run lint
npm run typecheck
npm run build      # type-check, build and post-build into dist/
npm run preview    # serve dist/ at /florea/
```

Node 20 or newer is required; CI uses Node 22.

## Deploying to GitHub Pages

The site is configured for `https://<user>.github.io/florea/` (`base: '/florea/'`
in `vite.config.ts`).

1. Push this project to a repository named `florea`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` lints, builds and publishes `dist/`.

`scripts/postbuild.mjs` runs after every build and makes direct links work on
static hosting:

- It writes a real `index.html` for each of the 55 routes, each with its own
  `<title>`, description and canonical URL. Deep links such as
  `/florea/atlas/coral-charm-peony/` return **200**, not a redirect.
- It writes `404.html` (`noindex`), so unknown paths render the custom 404 page.
- It generates `sitemap.xml` and `robots.txt`.
- It injects `<link rel="preload">` for the three above-the-fold font files.

To deploy under a different path, change `base` in `vite.config.ts` and `SITE`
in `scripts/postbuild.mjs`. Then update the absolute URLs in `index.html`
(canonical, Open Graph and icons) and `SITE_URL` in `src/lib/site.ts`.

## Project structure

```
src/
  main.tsx, App.tsx          router (one eager home page, the rest lazy)
  components/                Layout, Header, MobileMenu, InquiryDrawer, Footer, Intro,
                             BotanicalPlate, Photo, Calendar, PageHead, ui (shared primitives)
  pages/                     Home, Collections, CollectionPage, Atlas, VarietyPage,
                             PaletteStudio, Seasons, Cultivation, Wholesale, Inquiry,
                             Story, Journal, ArticlePage, Partner, Privacy, Credits, NotFound
  data/                      typed content: 6 collections, 30 varieties, 8 palettes,
                             6 journal articles, stages, segments, seasons; photos.json
  state/inquiry.tsx          inquiry list (context + reducer, persisted locally)
  lib/                       hooks (reveal, meta, focus trap, scroll lock), gsap setup,
                             inquiryService (transport seam), site constants
  styles/                    tokens, base, ui, chrome, plus one file per page area
scripts/                     postbuild.mjs, add-photo.mjs, og.html (social image source)
docs/ASSET_MANIFEST.md       every asset, its origin and licence, plus the photo slot list
```

## How the inquiry demo works

- **The inquiry list** (variety, quantity, packaging) is saved to
  `localStorage` under `florea.inquiry.v1`, so it survives navigation and
  reloads. It contains no personal data.
- **The form's non-personal answers** (business type, interests, timing) are
  kept in `sessionStorage` so that going back a step loses nothing.
  **Contact details stay in memory only** and are never stored.
- **Submission** goes through `src/lib/inquiryService.ts`. The default
  `demoTransport` sends nothing. It waits briefly and returns a `FL-DEMO-…`
  reference. To connect a real backend, implement the commented
  `httpTransport` against your own endpoint; the form, validation, review and
  confirmation states don't change.

## Photography

All 75 image slots use freely licensed photographs from Wikimedia Commons.
Credits and licence links are listed on `/credits` and in
`src/data/photos.json`. Any slot without a photo falls back to an original
procedural botanical plate. To replace or add a photo:

```bash
node scripts/add-photo.mjs col-peonies ~/Downloads/peony.jpg \
  --credit "Photographer" --source "https://…" --license "Unsplash License" \
  --alt "Describe the image" --use "Peonies collection"
```

The script creates the 800 px and 1600 px WebP files and records the credit.
The `/credits` page then lists it automatically. See `docs/ASSET_MANIFEST.md`
for the list of slots.

## Honesty constraints built in

- No prices, stock levels, testimonials, awards, certifications, statistics,
  addresses, phone numbers, emails or social accounts.
- Availability calendars are labelled illustrative everywhere they appear.
- The sustainability section describes intentions as a design philosophy and
  says plainly that it makes no environmental claims.
- The footer carries the portfolio disclosure on every page.
