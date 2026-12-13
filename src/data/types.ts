/* Structured content model for FLORÉA.
   Every commercial attribute here is illustrative — the shape is what a real
   grower would plug their own catalogue into. */

export type CollectionSlug = 'roses' | 'tulips' | 'ranunculus' | 'peonies' | 'chrysanthemums' | 'orchids'

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export type ColorGroup =
  | 'white'
  | 'cream'
  | 'blush'
  | 'pink'
  | 'coral'
  | 'apricot'
  | 'yellow'
  | 'red'
  | 'burgundy'
  | 'lavender'
  | 'green'

export type Application =
  | 'floral-design'
  | 'events'
  | 'wholesale'
  | 'retail'
  | 'hospitality'
  | 'garden-centre'

export type Form = 'cut' | 'potted'

/** 0 none · 1 limited · 2 available · 3 peak (illustrative) */
export type Level = 0 | 1 | 2 | 3

export type AvailabilityTier = 'year-round' | 'seasonal' | 'limited'

export type Motif =
  | 'rose'
  | 'tulip'
  | 'ranunculus'
  | 'peony'
  | 'chrysanthemum'
  | 'orchid'
  | 'leaf'
  | 'greenhouse'

/** A visual slot. If a licensed photograph exists for `key` in photos.json
    it is shown; otherwise a botanical plate is drawn from motif + tones. */
export interface Visual {
  key: string
  motif: Motif
  /** [paper, ink] tones for the illustrated plate fallback */
  tones: [string, string]
  /** Alt text describing the intended photograph */
  alt: string
  /** object-position for art-directed crops */
  focus?: string
}

export interface Variety {
  slug: string
  name: string
  common: string
  collection: CollectionSlug
  botanical: string
  type: string
  form: Form
  colors: ColorGroup[]
  swatch: string
  colorNote: string
  /** stem length range in cm (cut flowers) */
  stem?: [number, number]
  /** pot diameter in cm (potted plants) */
  pot?: number
  /** 12 characters, Jan→Dec, each 0–3 */
  months: string
  applications: Application[]
  packaging: string[]
  description: string
  visual: Visual
}

export interface Collection {
  slug: CollectionSlug
  number: string
  name: string
  genus: string
  tagline: string
  intro: string
  character: string
  seasonality: string
  wholesale: string
  accent: string
  wash: string
  visual: Visual
  detail: Visual
}

export interface Palette {
  slug: string
  name: string
  line: string
  note: string
  swatches: { name: string; hex: string; group: ColorGroup }[]
  wash: string
  ink: string
  varieties: string[]
}

export interface Article {
  slug: string
  title: string
  dek: string
  category: string
  minutes: number
  visual: Visual
  body: ArticleBlock[]
}

export type ArticleBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'list'; items: string[] }

export interface InquiryItem {
  slug: string
  qty: number
  packaging: string
}
