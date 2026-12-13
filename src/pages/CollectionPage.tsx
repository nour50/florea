import { Link, useParams } from 'react-router-dom'
import { Calendar } from '../components/Calendar'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { AvailabilityLegend, PortfolioNote, TextLink, VarietyTile, Words } from '../components/ui'
import { collectionBySlug, collections } from '../data/collections'
import { palettes } from '../data/palettes'
import type { CollectionSlug } from '../data/types'
import { APPLICATION_LABELS, varieties } from '../data/varieties'
import { useMeta, useReveal } from '../lib/hooks'
import NotFound from './NotFound'
import '../styles/pages.css'

export default function CollectionPage() {
  const { slug } = useParams()
  const c = collectionBySlug[slug as CollectionSlug]
  const ref = useReveal<HTMLDivElement>([slug])
  useMeta({
    title: c ? `${c.name} Collection` : 'Collection not found',
    description: c ? `${c.name} (${c.genus}) — ${c.tagline} An illustrative collection for professional flower buyers.` : 'This collection could not be found.',
    path: `/collections/${slug}`,
  })
  if (!c) return <NotFound />

  const list = varieties.filter((v) => v.collection === c.slug)
  const apps = Array.from(new Set(list.flatMap((v) => v.applications)))
  const relatedPalettes = palettes.filter((p) => p.varieties.some((s) => list.some((v) => v.slug === s)))
  const idx = collections.findIndex((x) => x.slug === c.slug)
  const next = collections[(idx + 1) % collections.length]

  return (
    <div ref={ref} className="coll" style={{ ['--accent' as string]: c.accent, ['--wash' as string]: c.wash }}>
      <header className="coll__hero wrap">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/collections', label: 'Collections' }, { label: c.name }]} />
        <p className="coll__num numeral" data-reveal="rise">
          {c.number} <span className="muted">/ 06</span>
        </p>
        <Words as="h1" className="mega coll__title" text={c.name} />
        <p className="coll__genus botanical" data-reveal="rise">
          {c.genus}
        </p>
        <div className="coll__media" data-reveal="mask">
          <Photo visual={c.visual} priority sizes="(min-width: 900px) 66vw, 100vw" />
        </div>
        <div className="coll__inset" data-reveal="mask">
          <Photo visual={c.detail} sizes="(min-width: 900px) 22vw, 40vw" />
        </div>
        <p className="coll__tag voice" data-reveal="rise">
          {c.tagline}
        </p>
      </header>

      <section className="wrap coll__intro section-sm">
        <p className="coll__lead" data-reveal="rise">
          {c.intro}
        </p>
        <dl className="coll__specs" data-reveal="rise">
          <div>
            <dt className="label label--muted">Character</dt>
            <dd>{c.character}</dd>
          </div>
          <div>
            <dt className="label label--muted">Seasonality</dt>
            <dd>{c.seasonality}</dd>
          </div>
          <div>
            <dt className="label label--muted">For the trade</dt>
            <dd>{c.wholesale}</dd>
          </div>
          <div>
            <dt className="label label--muted">Applications</dt>
            <dd>{apps.map((a) => APPLICATION_LABELS[a]).join(' · ')}</dd>
          </div>
        </dl>
      </section>

      <section className="coll__varieties section-sm bg-porcelain" aria-labelledby="var-title">
        <div className="wrap">
          <div className="coll__vhead">
            <h2 id="var-title" className="h2">
              Varieties <span className="voice muted">in this collection</span>
            </h2>
            <TextLink to={`/atlas?family=${c.slug}`}>Filter in the Atlas</TextLink>
          </div>
          <ul className="coll__grid" role="list">
            {list.map((v, i) => (
              <li key={v.slug} data-reveal="rise" style={{ ['--delay' as string]: `${(i % 3) * 90}ms` }}>
                <VarietyTile v={v} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section-sm" aria-labelledby="cal-title">
        <div className="coll__calhead">
          <h2 id="cal-title" className="h3">
            Through the year
          </h2>
          <AvailabilityLegend />
        </div>
        <Calendar varieties={list} caption={`Illustrative availability for the ${c.name} collection`} highlight={[new Date().getMonth()]} />
        <PortfolioNote className="coll__note">Availability shown is illustrative and does not represent real stock or growing schedules.</PortfolioNote>
      </section>

      {relatedPalettes.length > 0 && (
        <section className="wrap section-sm coll__palettes" aria-labelledby="pal-title">
          <h2 id="pal-title" className="label label--muted">
            Appears in these palettes
          </h2>
          <ul role="list">
            {relatedPalettes.map((p) => (
              <li key={p.slug}>
                <Link to={`/palette-studio?p=${p.slug}`} className="coll__pal">
                  <span className="coll__pal-sw" aria-hidden="true">
                    {p.swatches.map((s) => (
                      <span key={s.hex} style={{ background: s.hex }} />
                    ))}
                  </span>
                  <span className="h4">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Link to={`/collections/${next.slug}`} className="coll__next">
        <span className="wrap coll__next-inner">
          <span className="label label--muted">Next collection · {next.number}</span>
          <span className="display coll__next-name">
            {next.name} <span className="voice">→</span>
          </span>
        </span>
      </Link>
    </div>
  )
}
