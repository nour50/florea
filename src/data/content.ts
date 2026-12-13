import type { Season, Visual } from './types'

/* ——— Shared editorial visuals ——— */
export const V = {
  hero: {
    key: 'hero',
    motif: 'ranunculus',
    tones: ['#f3e6e1', '#a3505f'],
    alt: 'A soft pink ranunculus opening toward natural light, its petals wound in fine layers',
    focus: '50% 45%',
  },
  heroSecondary: {
    key: 'hero-secondary',
    motif: 'tulip',
    tones: ['#ece6da', '#4f5a44'],
    alt: 'Tulips growing in long rows inside a commercial glasshouse',
  },
  manifestoA: {
    key: 'manifesto-petals',
    motif: 'peony',
    tones: ['#f3e5e5', '#8f4458'],
    alt: 'Macro view of delicate flower petals in soft light',
  },
  manifestoB: {
    key: 'manifesto-greenhouse',
    motif: 'greenhouse',
    tones: ['#e8ebe0', '#29382b'],
    alt: 'The interior of a glass greenhouse with rows of growing plants',
  },
  greenhouseWide: {
    key: 'greenhouse-wide',
    motif: 'greenhouse',
    tones: ['#e5e9dd', '#29382b'],
    alt: 'An expansive commercial glasshouse with long rows of flowering plants',
  },
  sustain: {
    key: 'sustain',
    motif: 'leaf',
    tones: ['#e7ebdf', '#3d5040'],
    alt: 'Green leaves with droplets of water in soft greenhouse light',
  },
  sustainB: {
    key: 'sustain-b',
    motif: 'greenhouse',
    tones: ['#eae9df', '#4f5a44'],
    alt: 'Light falling through the glass roof of a greenhouse',
  },
  story: {
    key: 'story',
    motif: 'peony',
    tones: ['#f2e7e3', '#762a43'],
    alt: 'A still life of garden flowers arranged loosely in natural light',
  },
  storyB: {
    key: 'story-b',
    motif: 'leaf',
    tones: ['#ebe9df', '#29382b'],
    alt: 'Hands holding freshly cut flower stems',
  },
  wholesale: {
    key: 'wholesale',
    motif: 'tulip',
    tones: ['#eee8dd', '#5c4a32'],
    alt: 'Bunches of fresh flowers wrapped and prepared for wholesale distribution',
  },
  footer: {
    key: 'footer',
    motif: 'rose',
    tones: ['#2f3f31', '#a0ac96'],
    alt: 'A single flower against a dark green background',
  },
  notFound: {
    key: 'not-found',
    motif: 'tulip',
    tones: ['#efe9e0', '#762a43'],
    alt: 'A single tulip bending gracefully on its stem',
  },
} satisfies Record<string, Visual>

/* ——— Cultivation stages ——— */
export interface Stage {
  n: string
  title: string
  line: string
  body: string
  visual: Visual
}

export const stages: Stage[] = [
  {
    n: '01',
    title: 'Propagation',
    line: 'Every stem begins small.',
    body: 'Cuttings, plugs, bulbs and tubers are started under carefully managed conditions. Healthy root systems and uniform young plants set the foundation for consistent quality months later.',
    visual: { key: 'stage-propagation', motif: 'leaf', tones: ['#e9ece1', '#3d5040'], alt: 'Young plant seedlings growing in propagation trays' },
  },
  {
    n: '02',
    title: 'Growing',
    line: 'Patience, structured.',
    body: 'Plants move into growing beds or benches, where spacing, support and nutrition are matched to each crop. Growers watch for the subtle signals — leaf colour, stem strength, bud set — that predict a good harvest.',
    visual: { key: 'stage-growing', motif: 'greenhouse', tones: ['#e6eadf', '#29382b'], alt: 'Long rows of flowering plants growing inside a greenhouse' },
  },
  {
    n: '03',
    title: 'Climate & Care',
    line: 'Light, warmth, water, air.',
    body: 'Inside glass, a grower shapes the season itself: shading on bright days, gentle heat on cold nights, ventilation to keep air moving and irrigation timed to the plant’s needs. For short-day crops, light is controlled to guide flowering.',
    visual: { key: 'stage-climate', motif: 'greenhouse', tones: ['#ebebe2', '#4f5a44'], alt: 'Sunlight filtering through a greenhouse roof onto plants' },
  },
  {
    n: '04',
    title: 'Harvest',
    line: 'Cut at the right moment.',
    body: 'Each flower has its ideal cutting stage — a tulip still closed, a peony at soft bud, a rose just beginning to unfurl. Harvesting at the right moment protects vase life for the florist and, ultimately, the customer.',
    visual: { key: 'stage-harvest', motif: 'rose', tones: ['#f0e5e1', '#762a43'], alt: 'Freshly harvested flowers being gathered by hand' },
  },
  {
    n: '05',
    title: 'Selection',
    line: 'Graded with a careful eye.',
    body: 'Stems are sorted by length, head size and quality, so a buyer ordering a grade receives exactly that. Consistency is the quiet promise that turns a one-off order into a long relationship.',
    visual: { key: 'stage-selection', motif: 'tulip', tones: ['#efe8df', '#6c3a32'], alt: 'Flower stems being sorted and graded on a work table' },
  },
  {
    n: '06',
    title: 'Preparation & Distribution',
    line: 'Ready to travel.',
    body: 'Flowers are hydrated, bunched, sleeved and packed for the journey ahead — dry-packed for some routes, in water for others — then coordinated with distribution partners to arrive fresh.',
    visual: { key: 'stage-distribution', motif: 'ranunculus', tones: ['#efe6df', '#5c4a32'], alt: 'Wrapped bunches of flowers packed in boxes for distribution' },
  },
]

/* ——— Buyer segments ——— */
export interface Segment {
  slug: string
  title: string
  short: string
  needs: string
  points: string[]
  visual: Visual
}

export const segments: Segment[] = [
  {
    slug: 'florists',
    title: 'Florists & floral designers',
    short: 'For people who compose with flowers every day.',
    needs: 'Designers need character as much as consistency: unusual colours, beautiful forms, honest information about how a flower will open, and enough notice to plan seasonal work.',
    points: ['Variety-level colour and form detail', 'Bud-stage and vase-life guidance', 'Palette-based sourcing for weddings and installations'],
    visual: { key: 'seg-florists', motif: 'peony', tones: ['#f2e6e3', '#762a43'], alt: 'A floral designer arranging fresh flowers in a studio' },
  },
  {
    slug: 'distributors',
    title: 'Wholesale distributors',
    short: 'Volume, grading and dependable rhythm.',
    needs: 'Distributors depend on reliable grading, predictable packing specifications and clear communication about volumes week to week, so they can serve their own customers with confidence.',
    points: ['Standardised grades and pack sizes', 'Forward planning across the season', 'Coordinated logistics and documentation'],
    visual: { key: 'seg-distributors', motif: 'tulip', tones: ['#ece8dd', '#4f5a44'], alt: 'Boxes of packed flowers ready for wholesale distribution' },
  },
  {
    slug: 'garden-centres',
    title: 'Garden centres',
    short: 'Plants that sell themselves on the bench.',
    needs: 'Garden centres look for potted plants that arrive in flower, hold up under retail conditions and come labelled and ready for display — timed to the moments customers are buying.',
    points: ['Potted programmes timed to season', 'Retail-ready labelling and sleeving', 'Trolley and tray formats'],
    visual: { key: 'seg-garden-centres', motif: 'chrysanthemum', tones: ['#f0eadb', '#7d5f2a'], alt: 'Potted flowering plants displayed on a garden centre bench' },
  },
  {
    slug: 'retailers',
    title: 'Retailers & supermarkets',
    short: 'Consistency at the scale of every store.',
    needs: 'Retail buyers need flowers that look the same in every store, last at home and arrive in formats that make merchandising simple — with clear specifications agreed in advance.',
    points: ['Consistent bouquet components', 'Agreed specifications and sleeves', 'Seasonal ranges planned ahead'],
    visual: { key: 'seg-retailers', motif: 'rose', tones: ['#f1e5e2', '#8a3a4f'], alt: 'Wrapped bouquets of flowers in buckets ready for retail' },
  },
  {
    slug: 'hospitality',
    title: 'Hospitality & commercial',
    short: 'Flowers as part of an atmosphere.',
    needs: 'Hotels, restaurants and workplaces use flowers to create a feeling. They value long-lasting varieties, a coherent seasonal look and dependable recurring supply.',
    points: ['Long-lasting orchids and structural stems', 'Recurring scheduled supply', 'Palettes matched to interiors'],
    visual: { key: 'seg-hospitality', motif: 'orchid', tones: ['#eeebe9', '#5f4a6e'], alt: 'An elegant orchid arrangement in a calm interior' },
  },
]

/* ——— Seasons ——— */
export interface SeasonInfo {
  slug: Season
  name: string
  line: string
  body: string
  wash: string
  ink: string
  feature: string[]
  visual: Visual
}

export const seasons: SeasonInfo[] = [
  {
    slug: 'spring',
    name: 'Spring',
    line: 'Fresh tulips, delicate ranunculus, soft pastels and emerging greenery.',
    body: 'The busiest and perhaps most joyful window in floriculture. Greenhouse tulips and ranunculus reach their fullest range, and the first peonies appear toward the end of the season.',
    wash: '#f2f1e6',
    ink: '#55602f',
    feature: ['angelique-tulip', 'blush-silk-ranunculus', 'white-triumphator-tulip', 'lustre-ranunculus', 'apricot-parrot-tulip', 'blush-bulb-pan'],
    visual: { key: 'season-spring', motif: 'tulip', tones: ['#f1f0e3', '#6c7d3c'], alt: 'Fresh spring tulips in soft pastel colours' },
  },
  {
    slug: 'summer',
    name: 'Summer',
    line: 'Expressive flowers, rich colours and luminous light.',
    body: 'Long days bring generous blooms. Peonies open the season, garden roses flush with colour, and saturated tones become possible without feeling heavy.',
    wash: '#f6ebe6',
    ink: '#a3505f',
    feature: ['sarah-bernhardt-peony', 'coral-charm-peony', 'porcelain-garden-rose', 'quiet-blush-rose', 'coral-patio-rose', 'bowl-of-beauty-peony'],
    visual: { key: 'season-summer', motif: 'peony', tones: ['#f6e6e6', '#a3505f'], alt: 'Full summer peonies and garden roses in warm light' },
  },
  {
    slug: 'autumn',
    name: 'Autumn',
    line: 'Deep burgundy, warm amber and textured botanical compositions.',
    body: 'As the light lowers, palettes deepen. Chrysanthemums come into their own — disbuds, sprays and potted garden mums — alongside caramel roses and wine-dark tones.',
    wash: '#f3e9dc',
    ink: '#7a4a1e',
    feature: ['amber-disbud-chrysanthemum', 'golden-garden-mum', 'antique-caramel-rose', 'garnet-spray-chrysanthemum', 'velvet-mulberry-rose', 'silk-spider-chrysanthemum'],
    visual: { key: 'season-autumn', motif: 'chrysanthemum', tones: ['#f2e7d8', '#8c5a22'], alt: 'Amber and burgundy chrysanthemums in low autumn light' },
  },
  {
    slug: 'winter',
    name: 'Winter',
    line: 'White flowers, architectural orchids, muted greens and quiet sophistication.',
    body: 'A season of restraint. Cymbidiums and potted orchids provide structure, early forced tulips and ranunculus return, and white palettes feel especially luminous.',
    wash: '#eef0ec',
    ink: '#3f4a42',
    feature: ['jade-cymbidium', 'white-phalaenopsis', 'porcelain-ranunculus', 'bordeaux-ranunculus', 'white-triumphator-tulip', 'velvet-mulberry-rose'],
    visual: { key: 'season-winter', motif: 'orchid', tones: ['#ecefeb', '#3f4a42'], alt: 'White orchids and pale winter flowers in soft light' },
  },
]

/* ——— Responsible cultivation ——— */
export const principles = [
  {
    title: 'Water, considered',
    body: 'Irrigation timed to what plants actually need, and approaches such as capturing and recirculating water where a facility allows it.',
  },
  {
    title: 'Climate, managed carefully',
    body: 'Shading, screens, ventilation and heating used thoughtfully, so energy goes where it makes a difference to the crop.',
  },
  {
    title: 'Resources used with intention',
    body: 'Growing media, nutrients and inputs chosen and measured with care rather than habit.',
  },
  {
    title: 'Packaging, reconsidered',
    body: 'Protecting flowers in transit while continually questioning which materials are truly necessary.',
  },
  {
    title: 'Plant health first',
    body: 'Healthy plants, good hygiene and observation as the first line of care, before intervention.',
  },
  {
    title: 'Planning for the long term',
    body: 'Crop choices and growing schedules made with the next season — and the next decade — in mind.',
  },
]
