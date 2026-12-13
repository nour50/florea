/* GitHub Pages post-build.
   - Writes a real index.html for every known route (with its own title,
     description and canonical URL) so deep links return 200 and are crawlable.
   - Writes 404.html (the SPA shell) so unknown paths still render the
     custom 404 page client-side.
   - Generates sitemap.xml and robots.txt. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = 'https://nour50.github.io/florea'

const src = (f) => readFileSync(join(root, 'src/data', f), 'utf8')
const slugs = (file, re) => [...src(file).matchAll(re)].map((m) => m[1])

// Lightweight extraction from the typed data modules (no TS runtime needed)
const collections = slugs('collections.ts', /slug: '([a-z-]+)',\n\s+number:/g)
const varieties = [...src('varieties.ts').matchAll(/slug: '([a-z-]+)',\n\s+name: '([^']+)',\n\s+common: '([^']+)'/g)].map((m) => ({ slug: m[1], name: m[2], common: m[3] }))
const articles = [...src('journal.ts').matchAll(/slug: '([a-z-]+)',\n\s+title: '([^']+)',\n\s+dek: '([^']+)'/g)].map((m) => ({ slug: m[1], title: m[2], dek: m[3] }))

const cap = (s) => s[0].toUpperCase() + s.slice(1)
const routes = [
  { path: '/', title: 'FLORÉA — Beauty, grown with intention.', desc: null },
  { path: '/collections/', title: 'Collections · FLORÉA', desc: 'Six illustrative flower collections presented for professional buyers.' },
  ...collections.map((c) => ({ path: `/collections/${c}/`, title: `${cap(c)} Collection · FLORÉA`, desc: `The illustrative ${c} collection — varieties, seasonality and wholesale details.` })),
  { path: '/atlas/', title: 'The Flower Atlas · FLORÉA', desc: 'Search and filter thirty illustrative flower varieties by family, colour, season and application.' },
  ...varieties.map((v) => ({ path: `/atlas/${v.slug}/`, title: `${v.name} ${v.common} · FLORÉA`, desc: `${v.name} ${v.common} — illustrative specification, seasonality and wholesale inquiry.` })),
  { path: '/palette-studio/', title: 'The Palette Studio · FLORÉA', desc: 'Explore flowers by colour through eight curated palettes.' },
  { path: '/seasons/', title: 'Seasons in Bloom · FLORÉA', desc: 'An illustrative seasonal availability calendar for wholesale planning.' },
  { path: '/cultivation/', title: 'Our Cultivation · FLORÉA', desc: 'The six stages of commercial greenhouse flower cultivation.' },
  { path: '/wholesale/', title: 'Wholesale · FLORÉA', desc: 'How a flower grower supports florists, distributors, garden centres, retailers and hospitality buyers.' },
  { path: '/inquiry/', title: 'Wholesale Inquiry · FLORÉA', desc: 'A multi-step wholesale inquiry demonstration. Nothing is transmitted.' },
  { path: '/story/', title: 'Our Story · FLORÉA', desc: 'Cultivation is more than a process. It is a philosophy.' },
  { path: '/journal/', title: 'Field Notes · FLORÉA', desc: 'Editorial writing on seasonality, cultivation, design and sourcing.' },
  ...articles.map((a) => ({ path: `/journal/${a.slug}/`, title: `${a.title} · FLORÉA`, desc: a.dek })),
  { path: '/partner/', title: 'Become a Partner · FLORÉA', desc: 'Partnership enquiries — a demonstration contact experience.' },
  { path: '/privacy/', title: 'Privacy · FLORÉA', desc: 'How this portfolio concept handles data.' },
  { path: '/credits/', title: 'Image Credits · FLORÉA', desc: 'Photography sources and licences.' },
]

// Preload the three faces used above the fold so headlines render in the
// brand fonts without a late swap.
const fonts = readdirSync(join(dist, 'assets')).filter((f) => /^(bodoni-moda-latin-opsz-(normal|italic)|hanken-grotesk-latin-wght-normal)-.*\.woff2$/.test(f))
let shell = readFileSync(join(dist, 'index.html'), 'utf8')
shell = shell.replace(
  '</title>',
  `</title>\n${fonts.map((f) => `    <link rel="preload" href="/florea/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n')}`,
)
writeFileSync(join(dist, 'index.html'), shell)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const r of routes) {
  let html = shell
  const url = `${SITE}${r.path}`
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
  html = html.replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(r.title)}`)
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(r.title)}`)
  html = html.replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
  html = html.replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
  if (r.desc) {
    html = html.replace(/(<meta name="description" content=")[^"]*/, `$1${esc(r.desc)}`)
    html = html.replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(r.desc)}`)
    html = html.replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(r.desc)}`)
  }
  const out = join(dist, r.path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

writeFileSync(
  join(dist, '404.html'),
  shell.replace(/<title>[^<]*<\/title>/, '<title>Page not found · FLORÉA</title>').replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />'),
)

const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE}${r.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log(`postbuild: ${fonts.length} font preloads, ${routes.length} route entries, 404.html, sitemap.xml, robots.txt`)
if (varieties.length !== 30 || collections.length !== 6 || articles.length !== 6) {
  console.error(`postbuild: unexpected data counts (varieties ${varieties.length}, collections ${collections.length}, articles ${articles.length})`)
  process.exit(1)
}
