import photosJson from '../data/photos.json'

export const BASE = import.meta.env.BASE_URL // '/florea/'
export const SITE_URL = 'https://nour50.github.io/florea'
export const SITE_NAME = 'FLORÉA'

export interface PhotoRecord {
  /** file stem inside public/images — served as {stem}-800.webp & {stem}-1600.webp */
  file: string
  w: number
  h: number
  credit: string
  source: string
  license: string
  /** link to the licence deed, when the licence has one */
  licenseUrl?: string
  /** original file title at the source */
  title?: string
  use: string
  alt?: string
}

export const photos = photosJson as Record<string, PhotoRecord>

export const asset = (path: string) => `${BASE}${path.replace(/^\//, '')}`

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
