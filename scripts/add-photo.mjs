#!/usr/bin/env node
/* Add a licensed photograph to a visual slot.

   node scripts/add-photo.mjs <slot-key> <image-file> \
     --credit "Photographer name" --source "https://…photo page…" \
     --license "Unsplash License" --alt "Describe the photograph" [--use "Hero"]

   - Converts the image to {key}-800.webp and {key}-1600.webp in public/images
     (requires `cwebp`, e.g. `brew install webp`).
   - Records size, credit, source and licence in src/data/photos.json, which
     drives both the <Photo> component and the /credits page.
   - Slots without an entry keep their illustrated botanical plate.

   Slot keys: see docs/ASSET_MANIFEST.md (e.g. hero, col-roses, v-coral-charm-peony). */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const [key, file, ...rest] = process.argv.slice(2)
const opts = {}
for (let i = 0; i < rest.length; i += 2) opts[rest[i].replace(/^--/, '')] = rest[i + 1]

if (!key || !file || !opts.credit || !opts.source || !opts.license || !opts.alt) {
  console.error('Usage: node scripts/add-photo.mjs <slot-key> <image> --credit … --source … --license … --alt … [--use …]')
  process.exit(1)
}
if (!/^[a-z0-9-]+$/.test(key)) {
  console.error('Slot key must be lowercase letters, numbers and dashes.')
  process.exit(1)
}
const input = resolve(file)
if (!existsSync(input)) {
  console.error(`Image not found: ${input}`)
  process.exit(1)
}

const outDir = join(root, 'public/images')
mkdirSync(outDir, { recursive: true })
let w = 0
let h = 0
for (const width of [800, 1600]) {
  const out = join(outDir, `${key}-${width}.webp`)
  execFileSync('cwebp', ['-quiet', '-q', '78', '-m', '6', '-resize', String(width), '0', '-metadata', 'none', input, '-o', out])
  if (width === 1600) {
    const info = execFileSync('webpinfo', [out]).toString()
    w = Number(/Width: (\d+)/.exec(info)?.[1] ?? 1600)
    h = Number(/Height: (\d+)/.exec(info)?.[1] ?? 0)
  }
}

const jsonPath = join(root, 'src/data/photos.json')
const photos = JSON.parse(readFileSync(jsonPath, 'utf8'))
photos[key] = {
  file: key,
  w,
  h,
  credit: opts.credit,
  source: opts.source,
  license: opts.license,
  use: opts.use ?? key,
  alt: opts.alt,
}
writeFileSync(jsonPath, JSON.stringify(photos, null, 2) + '\n')
console.log(`Added ${key} (${w}×${h}) → public/images/${key}-800.webp, -1600.webp`)
