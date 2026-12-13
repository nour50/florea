import type { Application, AvailabilityTier, ColorGroup, Level, Motif, Season, Variety } from './types'

/* Thirty illustrative varieties. Names in quotes are established, historic or
   widely traded cultivar names used for botanical accuracy; house names are
   FLORÉA's illustrative catalogue names. No stock, schedule or grade shown
   here is real. */

const CUT_PACK = ['Bunches of 10, sleeved', 'Bunches of 20, sleeved', 'Hydrated bucket pack', 'Dry-pack flat box']
const POT_PACK = ['Tray of 6, sleeved', 'Tray of 10, labelled', 'Retail carton of 8']

const visual = (slug: string, motif: Motif, tones: [string, string], alt: string, focus?: string) => ({
  key: `v-${slug}`,
  motif,
  tones,
  alt,
  focus,
})

export const varieties: Variety[] = [
  /* ——— 01 Roses ——— */
  {
    slug: 'porcelain-garden-rose',
    name: 'Porcelain',
    common: 'Garden Rose',
    collection: 'roses',
    botanical: 'Rosa × hybrida',
    type: 'Garden type · cupped, many-petalled',
    form: 'cut',
    colors: ['white', 'cream'],
    swatch: '#f1e9dc',
    colorNote: 'Warm white outer petals deepening to a faint cream heart.',
    stem: [40, 60],
    months: '222233333322',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: CUT_PACK,
    description:
      'A soft, cupped garden rose that opens into a full rosette. Chosen for designers who want movement and a romantic, hand-gathered look.',
    visual: visual('porcelain-garden-rose', 'rose', ['#f2ebe1', '#8c7a63'], 'A creamy white garden rose with a full, cupped rosette of petals'),
  },
  {
    slug: 'quiet-blush-rose',
    name: 'Quiet Blush',
    common: 'Hybrid Tea Rose',
    collection: 'roses',
    botanical: 'Rosa × hybrida',
    type: 'Hybrid tea · high-centred',
    form: 'cut',
    colors: ['blush', 'pink'],
    swatch: '#e8c3c3',
    colorNote: 'Powdered blush with a slightly deeper pink at the centre.',
    stem: [50, 80],
    months: '223333333322',
    applications: ['retail', 'wholesale', 'floral-design'],
    packaging: CUT_PACK,
    description:
      'A dependable, elegant blush rose with a classic high-centred head — a versatile foundation for retail bouquets and wholesale programmes.',
    visual: visual('quiet-blush-rose', 'rose', ['#f3e3e1', '#a35a63'], 'A soft blush pink rose with a classic, high-centred bloom'),
  },
  {
    slug: 'velvet-mulberry-rose',
    name: 'Velvet Mulberry',
    common: 'Hybrid Tea Rose',
    collection: 'roses',
    botanical: 'Rosa × hybrida',
    type: 'Hybrid tea · large head',
    form: 'cut',
    colors: ['burgundy', 'red'],
    swatch: '#6d1f35',
    colorNote: 'Deep mulberry red with a velvety, light-absorbing finish.',
    stem: [50, 90],
    months: '332233333333',
    applications: ['floral-design', 'retail', 'hospitality', 'events'],
    packaging: CUT_PACK,
    description:
      'Dark, saturated and dramatic. A deep red rose for statement work, late-season palettes and long-stemmed retail presentations.',
    visual: visual('velvet-mulberry-rose', 'rose', ['#ead9d9', '#5e1a2e'], 'A deep burgundy rose with dark, velvety petals'),
  },
  {
    slug: 'antique-caramel-rose',
    name: 'Antique Caramel',
    common: 'Garden Rose',
    collection: 'roses',
    botanical: 'Rosa × hybrida',
    type: 'Garden type · quartered',
    form: 'cut',
    colors: ['apricot', 'cream'],
    swatch: '#d9b394',
    colorNote: 'Muted caramel and apricot tones, softening to parchment at the edges.',
    stem: [40, 60],
    months: '112233333321',
    applications: ['floral-design', 'events'],
    packaging: CUT_PACK,
    description:
      'A quartered, antique-style bloom in toasted apricot. Loved for autumn palettes and anywhere a warm, vintage tone is wanted.',
    visual: visual('antique-caramel-rose', 'rose', ['#f1e4d6', '#9a6a48'], 'An apricot caramel garden rose with a quartered, antique form'),
  },
  {
    slug: 'coral-patio-rose',
    name: 'Coral Terrace',
    common: 'Patio Rose',
    collection: 'roses',
    botanical: 'Rosa (patio group)',
    type: 'Compact potted rose',
    form: 'potted',
    colors: ['coral', 'pink'],
    swatch: '#e48f7d',
    colorNote: 'Bright coral blooms over glossy dark foliage.',
    pot: 13,
    months: '001233332100',
    applications: ['garden-centre', 'retail'],
    packaging: POT_PACK,
    description:
      'A compact, free-flowering potted rose for garden centres and retail plant programmes — colour on the bench and in the garden.',
    visual: visual('coral-patio-rose', 'rose', ['#f4e3dc', '#b25a48'], 'A compact potted rose covered in small coral flowers'),
  },

  /* ——— 02 Tulips ——— */
  {
    slug: 'angelique-tulip',
    name: 'Angélique',
    common: 'Double Late Tulip',
    collection: 'tulips',
    botanical: "Tulipa 'Angélique'",
    type: 'Double late · peony-flowered',
    form: 'cut',
    colors: ['blush', 'pink'],
    swatch: '#efc9cb',
    colorNote: 'Pale pink petals brushed with deeper rose and cream.',
    stem: [35, 45],
    months: '333210000012',
    applications: ['floral-design', 'retail', 'events'],
    packaging: CUT_PACK,
    description:
      'A classic peony-flowered tulip with layered, softly ruffled petals. Generous and romantic without losing the clean tulip stem.',
    visual: visual('angelique-tulip', 'tulip', ['#f5e6e3', '#b0646a'], 'A pale pink double tulip with layered, peony-like petals'),
  },
  {
    slug: 'queen-of-night-tulip',
    name: 'Queen of Night',
    common: 'Single Late Tulip',
    collection: 'tulips',
    botanical: "Tulipa 'Queen of Night'",
    type: 'Single late · satin finish',
    form: 'cut',
    colors: ['burgundy'],
    swatch: '#3e1a2a',
    colorNote: 'Deep maroon so dark it reads almost black, with a satin sheen.',
    stem: [40, 55],
    months: '123320000000',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: CUT_PACK,
    description:
      'An iconic dark tulip with a clean goblet shape. Adds depth and contrast to pale spring palettes and modern burgundy schemes.',
    visual: visual('queen-of-night-tulip', 'tulip', ['#e8dde0', '#3e1a2a'], 'A deep maroon, almost black tulip with a satin goblet-shaped bloom'),
  },
  {
    slug: 'white-triumphator-tulip',
    name: 'White Triumphator',
    common: 'Lily-flowered Tulip',
    collection: 'tulips',
    botanical: "Tulipa 'White Triumphator'",
    type: 'Lily-flowered · pointed petals',
    form: 'cut',
    colors: ['white'],
    swatch: '#f4f1e8',
    colorNote: 'Pure white with a fresh green flush at the base.',
    stem: [45, 60],
    months: '233310000012',
    applications: ['floral-design', 'hospitality', 'events', 'retail'],
    packaging: CUT_PACK,
    description:
      'Tall and graceful with elegantly pointed, reflexing petals. A refined white for architectural designs and minimal interiors.',
    visual: visual('white-triumphator-tulip', 'tulip', ['#efeee6', '#6f7a63'], 'A slender white lily-flowered tulip with pointed, reflexing petals'),
  },
  {
    slug: 'apricot-parrot-tulip',
    name: 'Apricot Parrot',
    common: 'Parrot Tulip',
    collection: 'tulips',
    botanical: "Tulipa 'Apricot Parrot'",
    type: 'Parrot · feathered, fringed',
    form: 'cut',
    colors: ['apricot', 'coral'],
    swatch: '#eba881',
    colorNote: 'Apricot and coral, feathered with cream and a hint of green.',
    stem: [35, 50],
    months: '123310000000',
    applications: ['floral-design', 'events'],
    packaging: CUT_PACK,
    description:
      'Exuberant, ruffled petals that twist as they open. A painterly tulip for expressive, gestural design work.',
    visual: visual('apricot-parrot-tulip', 'tulip', ['#f6e6da', '#c0704a'], 'An apricot parrot tulip with feathered, ruffled petals'),
  },
  {
    slug: 'blush-bulb-pan',
    name: 'Blush Bulb Pan',
    common: 'Potted Tulip',
    collection: 'tulips',
    botanical: 'Tulipa (early single, potted)',
    type: 'Bulb pan · 5 bulbs per pot',
    form: 'potted',
    colors: ['pink', 'blush'],
    swatch: '#e7a9b3',
    colorNote: 'Soft rose-pink cups over blue-green foliage.',
    pot: 12,
    months: '233200000002',
    applications: ['garden-centre', 'retail', 'hospitality'],
    packaging: POT_PACK,
    description:
      'Pre-planted bulbs that bloom on the shelf — a simple way for retailers and garden centres to bring spring indoors early.',
    visual: visual('blush-bulb-pan', 'tulip', ['#f4e6e6', '#a95767'], 'Pink tulips growing together in a small pot'),
  },

  /* ——— 03 Ranunculus ——— */
  {
    slug: 'porcelain-ranunculus',
    name: 'Porcelain',
    common: 'Ranunculus',
    collection: 'ranunculus',
    botanical: 'Ranunculus asiaticus',
    type: 'Full double',
    form: 'cut',
    colors: ['white', 'cream'],
    swatch: '#f3ede1',
    colorNote: 'Cool white petals around a green eye.',
    stem: [35, 50],
    months: '333320000123',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: CUT_PACK,
    description:
      'Layer upon layer of translucent white petals. A clean, luminous ranunculus that brings quiet detail to white and green designs.',
    visual: visual('porcelain-ranunculus', 'ranunculus', ['#f2efe6', '#7b8467'], 'A white ranunculus with a green centre and layered translucent petals'),
  },
  {
    slug: 'blush-silk-ranunculus',
    name: 'Blush Silk',
    common: 'Ranunculus',
    collection: 'ranunculus',
    botanical: 'Ranunculus asiaticus',
    type: 'Full double',
    form: 'cut',
    colors: ['blush', 'pink'],
    swatch: '#f0c7c5',
    colorNote: 'Pale petal pink, blushing deeper as it opens.',
    stem: [35, 50],
    months: '333320000123',
    applications: ['floral-design', 'events', 'retail'],
    packaging: CUT_PACK,
    description:
      'Our signature flower: a soft pink ranunculus with tightly wound, paper-thin petals that open slowly over several days.',
    visual: visual('blush-silk-ranunculus', 'ranunculus', ['#f6e7e4', '#b8686b'], 'A soft pink ranunculus with tightly wound, paper-thin petals'),
  },
  {
    slug: 'champagne-apricot-ranunculus',
    name: 'Champagne Apricot',
    common: 'Ranunculus',
    collection: 'ranunculus',
    botanical: 'Ranunculus asiaticus',
    type: 'Full double',
    form: 'cut',
    colors: ['apricot', 'cream'],
    swatch: '#efc6a3',
    colorNote: 'Peach and champagne tones with a warm, glowing centre.',
    stem: [35, 50],
    months: '333320000123',
    applications: ['floral-design', 'events'],
    packaging: CUT_PACK,
    description:
      'A warm apricot ranunculus that bridges blush and golden palettes — particularly useful for pastel and golden-hour schemes.',
    visual: visual('champagne-apricot-ranunculus', 'ranunculus', ['#f6e9dc', '#c07a4e'], 'A peach apricot ranunculus with a glowing warm centre'),
  },
  {
    slug: 'bordeaux-ranunculus',
    name: 'Bordeaux',
    common: 'Ranunculus',
    collection: 'ranunculus',
    botanical: 'Ranunculus asiaticus',
    type: 'Full double',
    form: 'cut',
    colors: ['burgundy', 'red'],
    swatch: '#6a1e2e',
    colorNote: 'Deep wine red, almost black at the heart.',
    stem: [35, 50],
    months: '333320000123',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: CUT_PACK,
    description:
      'A rich, wine-dark ranunculus that gives depth to winter and modern burgundy palettes without visual weight.',
    visual: visual('bordeaux-ranunculus', 'ranunculus', ['#ecdcdc', '#5e1a2a'], 'A deep wine red ranunculus with dark layered petals'),
  },
  {
    slug: 'lustre-ranunculus',
    name: 'Lustre Gold',
    common: 'Single Ranunculus',
    collection: 'ranunculus',
    botanical: 'Ranunculus asiaticus',
    type: 'Single-flowered · lacquered petals',
    form: 'cut',
    colors: ['yellow'],
    swatch: '#e8c15a',
    colorNote: 'Buttery gold with a reflective, lacquer-like sheen.',
    stem: [40, 60],
    months: '233320000012',
    applications: ['floral-design', 'events'],
    packaging: CUT_PACK,
    description:
      'Light, airy single blooms on branching stems. Their glossy petals catch light beautifully in loose, gestural arrangements.',
    visual: visual('lustre-ranunculus', 'ranunculus', ['#f5eed8', '#a98420'], 'Glossy golden yellow single ranunculus flowers on branching stems'),
  },

  /* ——— 04 Peonies ——— */
  {
    slug: 'sarah-bernhardt-peony',
    name: 'Sarah Bernhardt',
    common: 'Herbaceous Peony',
    collection: 'peonies',
    botanical: "Paeonia lactiflora 'Sarah Bernhardt'",
    type: 'Full double · fragrant',
    form: 'cut',
    colors: ['pink', 'blush'],
    swatch: '#eab1bf',
    colorNote: 'Apple-blossom pink with silvered petal edges.',
    stem: [50, 70],
    months: '000123200000',
    applications: ['floral-design', 'events', 'retail'],
    packaging: ['Bunches of 5, sleeved', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'A much-loved historic double peony with huge, fragrant blooms. The defining flower of the late-spring calendar for many florists.',
    visual: visual('sarah-bernhardt-peony', 'peony', ['#f6e5e8', '#b05a72'], 'A large, full pink peony with ruffled silvery-edged petals'),
  },
  {
    slug: 'duchesse-de-nemours-peony',
    name: 'Duchesse de Nemours',
    common: 'Herbaceous Peony',
    collection: 'peonies',
    botanical: "Paeonia lactiflora 'Duchesse de Nemours'",
    type: 'Full double · fragrant',
    form: 'cut',
    colors: ['white', 'cream'],
    swatch: '#f4eedf',
    colorNote: 'Creamy white with a soft butter-yellow glow at the centre.',
    stem: [50, 70],
    months: '000123210000',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: ['Bunches of 5, sleeved', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'A historic, fragrant white peony. Its creamy centre gives white palettes a warmth that pure whites sometimes lack.',
    visual: visual('duchesse-de-nemours-peony', 'peony', ['#f3efe3', '#8e8156'], 'A creamy white peony with a soft yellow glow at its centre'),
  },
  {
    slug: 'coral-charm-peony',
    name: 'Coral Charm',
    common: 'Hybrid Peony',
    collection: 'peonies',
    botanical: "Paeonia 'Coral Charm'",
    type: 'Semi-double · colour-changing',
    form: 'cut',
    colors: ['coral', 'apricot'],
    swatch: '#ee9d86',
    colorNote: 'Opens deep coral and fades through apricot to soft cream.',
    stem: [50, 65],
    months: '000132100000',
    applications: ['floral-design', 'events', 'retail'],
    packaging: ['Bunches of 5, sleeved', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'A semi-double hybrid that changes colour as it opens — vivid coral at first, gently fading to a peach-cream bowl.',
    visual: visual('coral-charm-peony', 'peony', ['#f7e6df', '#c0634c'], 'A coral peony with cupped semi-double petals'),
  },
  {
    slug: 'red-charm-peony',
    name: 'Red Charm',
    common: 'Hybrid Peony',
    collection: 'peonies',
    botanical: "Paeonia 'Red Charm'",
    type: 'Bomb double · early',
    form: 'cut',
    colors: ['red', 'burgundy'],
    swatch: '#9e1b2d',
    colorNote: 'Lustrous deep red with a dense, rounded centre.',
    stem: [45, 65],
    months: '000132000000',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: ['Bunches of 5, sleeved', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'A glowing red hybrid with a bomb-shaped centre. One of the earliest peonies of the season and a powerful focal flower.',
    visual: visual('red-charm-peony', 'peony', ['#efdcdc', '#8c1a2a'], 'A deep red peony with a dense rounded centre'),
  },
  {
    slug: 'bowl-of-beauty-peony',
    name: 'Bowl of Beauty',
    common: 'Japanese Peony',
    collection: 'peonies',
    botanical: "Paeonia lactiflora 'Bowl of Beauty'",
    type: 'Anemone form',
    form: 'cut',
    colors: ['pink', 'cream'],
    swatch: '#e59ab0',
    colorNote: 'Rose-pink guard petals cradling a cream, feathered centre.',
    stem: [50, 70],
    months: '000023200000',
    applications: ['floral-design', 'events'],
    packaging: ['Bunches of 5, sleeved', 'Bunches of 10, sleeved'],
    description:
      'A two-tone anemone-form peony — a wide bowl of pink petals around a crown of cream petaloids. Unmistakable in an arrangement.',
    visual: visual('bowl-of-beauty-peony', 'peony', ['#f6e5ea', '#b4547a'], 'A pink peony with a cream feathered centre'),
  },

  /* ——— 05 Chrysanthemums ——— */
  {
    slug: 'silk-spider-chrysanthemum',
    name: 'Silk Spider',
    common: 'Spider Chrysanthemum',
    collection: 'chrysanthemums',
    botanical: 'Chrysanthemum × morifolium',
    type: 'Disbud · spider form',
    form: 'cut',
    colors: ['green', 'white'],
    swatch: '#d9e2b5',
    colorNote: 'Pale lime green fine quilled petals, creaming at the tips.',
    stem: [60, 80],
    months: '222222333322',
    applications: ['floral-design', 'hospitality', 'wholesale'],
    packaging: ['Single stems, netted', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'Fine, quilled petals radiating from a single large head. A graphic, contemporary flower with excellent vase life.',
    visual: visual('silk-spider-chrysanthemum', 'chrysanthemum', ['#eef0e0', '#6c7d3c'], 'A pale green spider chrysanthemum with fine quilled petals'),
  },
  {
    slug: 'amber-disbud-chrysanthemum',
    name: 'Amber',
    common: 'Disbud Chrysanthemum',
    collection: 'chrysanthemums',
    botanical: 'Chrysanthemum × morifolium',
    type: 'Disbud · incurved',
    form: 'cut',
    colors: ['apricot', 'yellow'],
    swatch: '#d89a4b',
    colorNote: 'Warm bronze-amber with honeyed inner petals.',
    stem: [60, 80],
    months: '222222333322',
    applications: ['floral-design', 'wholesale', 'retail'],
    packaging: ['Single stems, netted', 'Bunches of 10, sleeved', 'Dry-pack flat box'],
    description:
      'A large incurved bloom in warm amber. Sculptural and long-lasting — a natural fit for autumn and golden-hour palettes.',
    visual: visual('amber-disbud-chrysanthemum', 'chrysanthemum', ['#f4e8d6', '#a7682a'], 'A large incurved amber bronze chrysanthemum bloom'),
  },
  {
    slug: 'snow-pompon-chrysanthemum',
    name: 'Snow Pompon',
    common: 'Pompon Spray',
    collection: 'chrysanthemums',
    botanical: 'Chrysanthemum × morifolium',
    type: 'Spray · pompon',
    form: 'cut',
    colors: ['white'],
    swatch: '#f2f0e6',
    colorNote: 'Clean white globes with a faint green eye.',
    stem: [60, 75],
    months: '222222333322',
    applications: ['wholesale', 'retail', 'floral-design'],
    packaging: ['Bunches by weight, sleeved', 'Bunches of 10, sleeved', 'Hydrated bucket pack'],
    description:
      'Neat, button-like pompons clustered along each stem. A reliable white for wholesale bunching and texture in designed work.',
    visual: visual('snow-pompon-chrysanthemum', 'chrysanthemum', ['#efefe7', '#7c826e'], 'Small round white pompon chrysanthemums clustered on a stem'),
  },
  {
    slug: 'garnet-spray-chrysanthemum',
    name: 'Garnet',
    common: 'Decorative Spray',
    collection: 'chrysanthemums',
    botanical: 'Chrysanthemum × morifolium',
    type: 'Spray · decorative',
    form: 'cut',
    colors: ['burgundy', 'red'],
    swatch: '#7a2235',
    colorNote: 'Garnet red with a silvered reverse on each petal.',
    stem: [60, 75],
    months: '222222333322',
    applications: ['wholesale', 'retail', 'floral-design'],
    packaging: ['Bunches by weight, sleeved', 'Bunches of 10, sleeved', 'Hydrated bucket pack'],
    description:
      'Several decorative heads per stem in a deep garnet. Gives volume and colour to bouquets at an accessible stem count.',
    visual: visual('garnet-spray-chrysanthemum', 'chrysanthemum', ['#efdedf', '#6e1f30'], 'Deep garnet red chrysanthemum flowers on a branching spray'),
  },
  {
    slug: 'golden-garden-mum',
    name: 'Harvest Gold',
    common: 'Garden Mum',
    collection: 'chrysanthemums',
    botanical: 'Chrysanthemum × morifolium (potted)',
    type: 'Potted cushion mum',
    form: 'potted',
    colors: ['yellow', 'apricot'],
    swatch: '#e2b23a',
    colorNote: 'A dome of saturated gold blooms.',
    pot: 15,
    months: '000000123310',
    applications: ['garden-centre', 'retail', 'hospitality'],
    packaging: POT_PACK,
    description:
      'A domed cushion of golden flowers. A traditional autumn plant for garden centres, retail entrances and seasonal displays.',
    visual: visual('golden-garden-mum', 'chrysanthemum', ['#f5edd6', '#a37b12'], 'A potted dome of golden yellow chrysanthemum flowers'),
  },

  /* ——— 06 Orchids ——— */
  {
    slug: 'white-phalaenopsis',
    name: 'White Cascade',
    common: 'Moth Orchid',
    collection: 'orchids',
    botanical: 'Phalaenopsis hybrid',
    type: 'Potted · two spikes',
    form: 'potted',
    colors: ['white'],
    swatch: '#f6f4ef',
    colorNote: 'Pure white with a pale gold lip.',
    pot: 12,
    months: '332222222233',
    applications: ['hospitality', 'retail', 'garden-centre'],
    packaging: ['Sleeved, boxed singly', 'Tray of 6, sleeved', 'Retail carton of 8'],
    description:
      'Arching sprays of flat white flowers that can last for weeks. The archetypal interior plant for hospitality and gifting.',
    visual: visual('white-phalaenopsis', 'orchid', ['#f0efea', '#7d7458'], 'A white moth orchid with arching sprays of flowers'),
  },
  {
    slug: 'orchid-phalaenopsis-magenta',
    name: 'Orchid Rose',
    common: 'Moth Orchid',
    collection: 'orchids',
    botanical: 'Phalaenopsis hybrid',
    type: 'Potted · two spikes',
    form: 'potted',
    colors: ['pink', 'lavender'],
    swatch: '#c86aa0',
    colorNote: 'Orchid pink veined with deeper magenta.',
    pot: 12,
    months: '332222222233',
    applications: ['retail', 'garden-centre', 'hospitality'],
    packaging: ['Sleeved, boxed singly', 'Tray of 6, sleeved', 'Retail carton of 8'],
    description:
      'A vivid pink moth orchid with delicate veining — bright enough for retail impact, refined enough for interiors.',
    visual: visual('orchid-phalaenopsis-magenta', 'orchid', ['#f3e4ee', '#8e3f71'], 'A pink moth orchid with magenta veined petals'),
  },
  {
    slug: 'jade-cymbidium',
    name: 'Jade',
    common: 'Cymbidium',
    collection: 'orchids',
    botanical: 'Cymbidium hybrid',
    type: 'Cut stem · standard',
    form: 'cut',
    colors: ['green'],
    swatch: '#b7c486',
    colorNote: 'Fresh jade green with a cream lip freckled in burgundy.',
    stem: [60, 90],
    months: '332000000233',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: ['Single stems in water tubes', 'Boxed stems, 4 per box'],
    description:
      'Long stems of waxy, long-lasting blooms. A winter-season orchid prized by designers for structure and freshness.',
    visual: visual('jade-cymbidium', 'orchid', ['#eef0e2', '#5d6d2f'], 'Green cymbidium orchid flowers on a long stem'),
  },
  {
    slug: 'violet-vanda',
    name: 'Violet Tessellate',
    common: 'Vanda Orchid',
    collection: 'orchids',
    botanical: 'Vanda hybrid',
    type: 'Cut stem · tessellated',
    form: 'cut',
    colors: ['lavender'],
    swatch: '#8b6bb1',
    colorNote: 'Lavender violet with a fine checkered pattern.',
    stem: [40, 60],
    months: '222222222222',
    applications: ['floral-design', 'events', 'hospitality'],
    packaging: ['Single stems in water tubes', 'Boxed stems, 6 per box'],
    description:
      'Flat, round, tessellated blooms in lavender violet — an unusual colour story for contemporary event and interior work.',
    visual: visual('violet-vanda', 'orchid', ['#ebe6f0', '#5f4583'], 'Violet vanda orchid flowers with a fine checkered pattern'),
  },
  {
    slug: 'golden-oncidium',
    name: 'Golden Dancer',
    common: 'Oncidium',
    collection: 'orchids',
    botanical: 'Oncidium hybrid',
    type: 'Cut spray · many small flowers',
    form: 'cut',
    colors: ['yellow'],
    swatch: '#e6c247',
    colorNote: 'Bright gold with fine chestnut markings.',
    stem: [50, 80],
    months: '222222222222',
    applications: ['floral-design', 'events', 'retail'],
    packaging: ['Bunches of 5, sleeved', 'Single stems in water tubes'],
    description:
      'Airy sprays of small golden flowers that seem to dance on the stem. Adds lightness and movement to designs.',
    visual: visual('golden-oncidium', 'orchid', ['#f5efd8', '#a07d12'], 'Sprays of small golden yellow oncidium orchid flowers'),
  },
]

export const varietyBySlug: Record<string, Variety> = Object.fromEntries(varieties.map((v) => [v.slug, v]))

/* ——— Derived attributes ——— */

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3))

export const SEASON_MONTHS: Record<Season, number[]> = {
  spring: [2, 3, 4],
  summer: [5, 6, 7],
  autumn: [8, 9, 10],
  winter: [11, 0, 1],
}

export const levels = (v: Variety): Level[] => v.months.split('').map((n) => Number(n) as Level)

export const levelIn = (v: Variety, monthIndex: number): Level => Number(v.months[monthIndex]) as Level

export const seasonsOf = (v: Variety): Season[] =>
  (Object.keys(SEASON_MONTHS) as Season[]).filter((s) => SEASON_MONTHS[s].some((m) => levelIn(v, m) >= 2))

export const tierOf = (v: Variety): AvailabilityTier => {
  const open = levels(v).filter((l) => l >= 2).length
  if (open === 12) return 'year-round'
  if (open >= 5) return 'seasonal'
  return 'limited'
}

export const peakMonths = (v: Variety) =>
  levels(v)
    .map((l, i) => (l === 3 ? MONTHS_SHORT[i] : null))
    .filter(Boolean) as string[]

export const sizeLabel = (v: Variety) => (v.stem ? `${v.stem[0]}–${v.stem[1]} cm stem` : `${v.pot} cm pot`)

export const COLOR_LABELS: Record<ColorGroup, string> = {
  white: 'White',
  cream: 'Cream',
  blush: 'Blush',
  pink: 'Pink',
  coral: 'Coral',
  apricot: 'Apricot',
  yellow: 'Gold',
  red: 'Red',
  burgundy: 'Burgundy',
  lavender: 'Lavender',
  green: 'Green',
}

export const COLOR_HEX: Record<ColorGroup, string> = {
  white: '#f6f3ec',
  cream: '#efe4cc',
  blush: '#efcfcb',
  pink: '#e39aae',
  coral: '#e88e78',
  apricot: '#e7b083',
  yellow: '#e3be4a',
  red: '#a2202f',
  burgundy: '#5e1a2e',
  lavender: '#9a82bd',
  green: '#b6c38a',
}

export const APPLICATION_LABELS: Record<Application, string> = {
  'floral-design': 'Floral design',
  events: 'Events & installations',
  wholesale: 'Wholesale bunching',
  retail: 'Retail bouquets & plants',
  hospitality: 'Hospitality & interiors',
  'garden-centre': 'Garden centres',
}

export const SEASON_LABELS: Record<Season, string> = {
  spring: 'Spring',
  summer: 'Summer',
  autumn: 'Autumn',
  winter: 'Winter',
}

export const TIER_LABELS: Record<AvailabilityTier, string> = {
  'year-round': 'Year-round programme',
  seasonal: 'Seasonal',
  limited: 'Short season',
}

export const LEVEL_LABELS = ['Not typical', 'Limited', 'Available', 'Peak'] as const

export const currentSeason = (): Season => {
  const m = new Date().getMonth()
  return (Object.keys(SEASON_MONTHS) as Season[]).find((s) => SEASON_MONTHS[s].includes(m)) ?? 'spring'
}
