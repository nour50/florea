# FLORÉA — Asset Manifest

Every visual asset shipped with the site, its origin and its licence.
`src/data/photos.json` is the single source of truth for photography; the
`/credits` page renders directly from it.

## Current state

All 75 image slots use **photographs from Wikimedia Commons**, each under a free
licence: 14 CC0, 2 public domain, 18 CC BY and 41 CC BY-SA.
Each was downloaded at about 1920px, then resized and converted to WebP (800 and
1600 px) with no other changes. Photographer, source page, licence and licence
link for every image are in `src/data/photos.json` and on the site's `/credits`
page. One slot (Our Story) uses a public-domain Dutch Golden Age flower painting
by Carstian Luyckx.

The photographs are used illustratively. None depict FLORÉA (a fictional
brand). Captions stay generic and never claim a photo shows FLORÉA's own
greenhouses, staff or products. The procedural botanical plates remain in the
code as the fallback for any slot without a photo.

## Bundled assets

| Asset | Origin | Licence |
| --- | --- | --- |
| Photographs (75 slots) | Wikimedia Commons, individual authors listed in `src/data/photos.json` | CC0 / Public domain / CC BY / CC BY-SA, per image |
| Botanical plates (fallback) | Original SVG, generated in code for this project | Project's own |
| Wordmark, petal monogram, `public/favicon.svg` | Original, drawn for this project | Project's own |
| `public/favicon-32.png`, `public/apple-touch-icon.png` | Rendered from `favicon.svg` | Project's own |
| `public/og-image.jpg` (1200×630) | Rendered from `scripts/og.html` (brand type + botanical plate) | Project's own |
| Bodoni Moda (variable, Latin subset) | The Bodoni Moda Project Authors (indestructible type), via Fontsource 5.3.1 | SIL OFL 1.1 — `src/assets/fonts/OFL-BodoniModa.txt` |
| Hanken Grotesk (variable, Latin subset) | The Hanken Grotesk Project Authors, via Fontsource 5.3.1 | SIL OFL 1.1 — `src/assets/fonts/OFL-HankenGrotesk.txt` |

## Adding licensed photography

Use only images whose licence allows free commercial use without
endorsement (e.g. Unsplash License, Pexels License, CC0, or CC BY with credit).
Never present a real greenhouse photograph as a FLORÉA facility: captions
must stay generic ("Under glass", "Fig. 03").

```bash
brew install webp   # once, for cwebp/webpinfo
node scripts/add-photo.mjs hero ~/Downloads/ranunculus.jpg \
  --credit "Photographer Name" \
  --source "https://unsplash.com/photos/…" \
  --license "Unsplash License" \
  --alt "Close view of a blush ranunculus bloom" \
  --use "Home hero"
```

The script writes `public/images/<slot>-800.webp` and `-1600.webp`, then
records dimensions, credit, source, licence and alt text in `photos.json`.

## Slot inventory

| Slot key | Where it appears | Current |
| --- | --- | --- |
| `hero`, `hero-secondary` | Home hero (main frame, inset) | Photo (see photos.json) |
| `manifesto-petals`, `manifesto-greenhouse` | Home manifesto | Photo (see photos.json) |
| `greenhouse-wide` | Home & Cultivation interludes | Photo (see photos.json) |
| `sustain`, `sustain-b` | Responsible cultivation | Photo (see photos.json) |
| `story`, `story-b` | Our Story | Photo (see photos.json) |
| `wholesale` | Wholesale page | Photo (see photos.json) |
| `footer` | Footer image | Photo (see photos.json) |
| `not-found` | 404 page | Photo (see photos.json) |
| `col-<collection>`, `col-<collection>-detail` | Collections (roses, tulips, ranunculus, peonies, chrysanthemums, orchids) | Photo (see photos.json) |
| `stage-propagation` … `stage-distribution` | Cultivation stages (6) | Photo (see photos.json) |
| `seg-florists` … `seg-hospitality` | Buyer segments (5) | Photo (see photos.json) |
| `season-spring` … `season-winter` | Seasons (4) | Photo (see photos.json) |
| `v-porcelain-garden-rose` | Porcelain Garden Rose | Photo (see photos.json) |
| `v-quiet-blush-rose` | Quiet Blush Hybrid Tea Rose | Photo (see photos.json) |
| `v-velvet-mulberry-rose` | Velvet Mulberry Hybrid Tea Rose | Photo (see photos.json) |
| `v-antique-caramel-rose` | Antique Caramel Garden Rose | Photo (see photos.json) |
| `v-coral-patio-rose` | Coral Terrace Patio Rose | Photo (see photos.json) |
| `v-angelique-tulip` | Angélique Double Late Tulip | Photo (see photos.json) |
| `v-queen-of-night-tulip` | Queen of Night Single Late Tulip | Photo (see photos.json) |
| `v-white-triumphator-tulip` | White Triumphator Lily-flowered Tulip | Photo (see photos.json) |
| `v-apricot-parrot-tulip` | Apricot Parrot Parrot Tulip | Photo (see photos.json) |
| `v-blush-bulb-pan` | Blush Bulb Pan Potted Tulip | Photo (see photos.json) |
| `v-porcelain-ranunculus` | Porcelain Ranunculus | Photo (see photos.json) |
| `v-blush-silk-ranunculus` | Blush Silk Ranunculus | Photo (see photos.json) |
| `v-champagne-apricot-ranunculus` | Champagne Apricot Ranunculus | Photo (see photos.json) |
| `v-bordeaux-ranunculus` | Bordeaux Ranunculus | Photo (see photos.json) |
| `v-lustre-ranunculus` | Lustre Gold Single Ranunculus | Photo (see photos.json) |
| `v-sarah-bernhardt-peony` | Sarah Bernhardt Herbaceous Peony | Photo (see photos.json) |
| `v-duchesse-de-nemours-peony` | Duchesse de Nemours Herbaceous Peony | Photo (see photos.json) |
| `v-coral-charm-peony` | Coral Charm Hybrid Peony | Photo (see photos.json) |
| `v-red-charm-peony` | Red Charm Hybrid Peony | Photo (see photos.json) |
| `v-bowl-of-beauty-peony` | Bowl of Beauty Japanese Peony | Photo (see photos.json) |
| `v-silk-spider-chrysanthemum` | Silk Spider Spider Chrysanthemum | Photo (see photos.json) |
| `v-amber-disbud-chrysanthemum` | Amber Disbud Chrysanthemum | Photo (see photos.json) |
| `v-snow-pompon-chrysanthemum` | Snow Pompon Pompon Spray | Photo (see photos.json) |
| `v-garnet-spray-chrysanthemum` | Garnet Decorative Spray | Photo (see photos.json) |
| `v-golden-garden-mum` | Harvest Gold Garden Mum | Photo (see photos.json) |
| `v-white-phalaenopsis` | White Cascade Moth Orchid | Photo (see photos.json) |
| `v-orchid-phalaenopsis-magenta` | Orchid Rose Moth Orchid | Photo (see photos.json) |
| `v-jade-cymbidium` | Jade Cymbidium | Photo (see photos.json) |
| `v-violet-vanda` | Violet Tessellate Vanda Orchid | Photo (see photos.json) |
| `v-golden-oncidium` | Golden Dancer Oncidium | Photo (see photos.json) |
