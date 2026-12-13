import type { Collection, CollectionSlug } from './types'

export const collections: Collection[] = [
  {
    slug: 'roses',
    number: '01',
    name: 'Roses',
    genus: 'Rosa',
    tagline: 'Timeless character, expressive color, and elegant forms.',
    intro:
      'The rose is the flower buyers measure every other flower against. Our illustrative rose collection moves from quiet porcelain garden roses to deep, velvet mulberry — chosen for head shape, petal count and the way each opens over its vase life.',
    character:
      'Cupped garden forms for designers who want movement; classic high-centred heads for retail consistency; a potted patio rose for garden centres.',
    seasonality:
      'Greenhouse roses can be planned across the year, with natural peaks around the spring and early-summer flush. Specific colours and stem grades shift with light levels and demand.',
    wholesale:
      'Typically graded by stem length and head size, sleeved in bunches of ten or twenty, and shipped hydrated or dry-packed depending on transit time.',
    accent: '#8a3a4f',
    wash: '#f4e8e6',
    visual: {
      key: 'col-roses',
      motif: 'rose',
      tones: ['#efe2dc', '#8a3a4f'],
      alt: 'A single blush garden rose, its outer petals beginning to relax, against soft natural light',
    },
    detail: {
      key: 'col-roses-detail',
      motif: 'rose',
      tones: ['#e9dad3', '#5b2333'],
      alt: 'Close detail of layered rose petals with fine natural texture',
    },
  },
  {
    slug: 'tulips',
    number: '02',
    name: 'Tulips',
    genus: 'Tulipa',
    tagline: 'Clean silhouettes, seasonal beauty, and sophisticated color palettes.',
    intro:
      'Tulips keep growing after they are cut — bending toward light, lengthening, opening wide. That living quality is why designers love them. The collection gathers peony-flowered doubles, lily-flowered silhouettes and feathered parrots.',
    character:
      'Architectural single forms, generous doubles, and a potted bulb pan that brings the season indoors for retail and garden-centre buyers.',
    seasonality:
      'Forced in greenhouses from late autumn, with the richest choice from mid-winter into spring. Late varieties such as parrots and dark singles typically arrive later in the window.',
    wholesale:
      'Usually supplied in bunches of ten, sleeved, often dry-packed in boxes. Bulb pans and pots are traded by tray.',
    accent: '#a2564a',
    wash: '#f5ebe3',
    visual: {
      key: 'col-tulips',
      motif: 'tulip',
      tones: ['#f1e6dc', '#9c4d42'],
      alt: 'Rows of tulips growing inside a bright glasshouse, stems upright and petals closed',
    },
    detail: {
      key: 'col-tulips-detail',
      motif: 'tulip',
      tones: ['#ece3d6', '#6c3a32'],
      alt: 'A pale tulip seen close, with a clean curved silhouette',
    },
  },
  {
    slug: 'ranunculus',
    number: '03',
    name: 'Ranunculus',
    genus: 'Ranunculus asiaticus',
    tagline: 'Intricate layers, delicate textures, and romantic botanical forms.',
    intro:
      'Dozens of tissue-thin petals, wound tight like paper. Ranunculus open slowly and beautifully, which makes them one of the most requested flowers in contemporary floral design.',
    character:
      'Full double forms in porcelain, blush, apricot and Bordeaux, alongside a lustrous single-flowered type that catches light like lacquer.',
    seasonality:
      'A cool-season crop: greenhouse production typically runs from late autumn through spring, with the fullest colour range in late winter.',
    wholesale:
      'Commonly bunched in tens and graded by head size. Careful hydration and gentle packing protect the delicate stems in transit.',
    accent: '#b0665a',
    wash: '#f6ece6',
    visual: {
      key: 'col-ranunculus',
      motif: 'ranunculus',
      tones: ['#f3e7df', '#a35a4f'],
      alt: 'Ranunculus blooms in soft pink and cream, their many thin petals wound in tight spirals',
    },
    detail: {
      key: 'col-ranunculus-detail',
      motif: 'ranunculus',
      tones: ['#efe4da', '#704038'],
      alt: 'Macro view of the spiralled centre of a ranunculus flower',
    },
  },
  {
    slug: 'peonies',
    number: '04',
    name: 'Peonies',
    genus: 'Paeonia',
    tagline: 'Generous blooms, expressive textures, and distinctive seasonal appeal.',
    intro:
      'Few flowers carry as much anticipation. Peonies arrive for a short, generous window, open from tight buds into full, fragrant bowls, and define the late-spring calendar for many florists.',
    character:
      'Historic lactiflora doubles, coral semi-doubles that fade through apricot to cream, deep red hybrids and anemone-form Japanese types.',
    seasonality:
      'A short, highly seasonal crop, concentrated in late spring and early summer in the northern hemisphere. Planning ahead matters more here than for almost any other flower.',
    wholesale:
      'Sold by bud stage — from firm "marshmallow" buds to colour-showing — usually in bunches of five or ten, and planned well before the season opens.',
    accent: '#a8506a',
    wash: '#f6e9ec',
    visual: {
      key: 'col-peonies',
      motif: 'peony',
      tones: ['#f4e4e6', '#9b4660'],
      alt: 'A full pink peony bloom opening, its ruffled petals catching soft light',
    },
    detail: {
      key: 'col-peonies-detail',
      motif: 'peony',
      tones: ['#efe0e1', '#6e3043'],
      alt: 'Close detail of ruffled peony petals',
    },
  },
  {
    slug: 'chrysanthemums',
    number: '05',
    name: 'Chrysanthemums',
    genus: 'Chrysanthemum × morifolium',
    tagline: 'Versatile forms, rich color variations, and commercial floral applications.',
    intro:
      'The quiet workhorse of commercial floriculture, and far more varied than its reputation suggests: fine spider forms, sculptural disbuds, button pompons and generous potted garden mums.',
    character:
      'Long vase life and an enormous range of forms make chrysanthemums essential for wholesale bunching, retail bouquets and autumn plant programmes.',
    seasonality:
      'As short-day plants, chrysanthemums respond to controlled light, which allows greenhouse cultivation across much of the year. Potted garden mums are traditionally an autumn crop.',
    wholesale:
      'Cut stems in bunches or by the stem for disbuds; spray types in bunches by weight; potted mums by tray or trolley.',
    accent: '#8c6a2f',
    wash: '#f3ede0',
    visual: {
      key: 'col-chrysanthemums',
      motif: 'chrysanthemum',
      tones: ['#efe8d8', '#7d5f2a'],
      alt: 'A chrysanthemum seen from above, its fine petals radiating in perfect rows',
    },
    detail: {
      key: 'col-chrysanthemums-detail',
      motif: 'chrysanthemum',
      tones: ['#ebe4d3', '#4f3d1c'],
      alt: 'Close view of tightly packed chrysanthemum petals',
    },
  },
  {
    slug: 'orchids',
    number: '06',
    name: 'Orchids',
    genus: 'Orchidaceae',
    tagline: 'Architectural elegance, refined silhouettes, and ornamental sophistication.',
    intro:
      'Orchids bring structure: arching sprays, sculpted lips, waxy petals that hold their form for weeks. The collection spans potted moth orchids and long-lasting cut stems.',
    character:
      'Phalaenopsis for interiors and gifting, Cymbidium for winter design work, Vanda and Oncidium for colour and movement.',
    seasonality:
      'Potted Phalaenopsis can be programmed throughout the year; Cymbidium cut stems traditionally peak through the winter months.',
    wholesale:
      'Potted orchids are graded by spike count and pot size, sleeved and boxed; cut orchids travel in individual water tubes.',
    accent: '#5f4a6e',
    wash: '#efecf0',
    visual: {
      key: 'col-orchids',
      motif: 'orchid',
      tones: ['#ece8ea', '#5f4a6e'],
      alt: 'A white moth orchid spray arching against a quiet, pale background',
    },
    detail: {
      key: 'col-orchids-detail',
      motif: 'orchid',
      tones: ['#e7e3e4', '#3f3049'],
      alt: 'Close detail of an orchid lip and column',
    },
  },
]

export const collectionBySlug = Object.fromEntries(collections.map((c) => [c.slug, c])) as Record<
  CollectionSlug,
  Collection
>
