import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { AvailabilityLegend, AvailabilityStrip, PortfolioNote, QtyStepper, TextLink, VarietyTile } from '../components/ui'
import { collectionBySlug } from '../data/collections'
import { palettes } from '../data/palettes'
import type { Visual } from '../data/types'
import {
  APPLICATION_LABELS,
  COLOR_LABELS,
  SEASON_LABELS,
  TIER_LABELS,
  peakMonths,
  seasonsOf,
  tierOf,
  varieties,
  varietyBySlug,
} from '../data/varieties'
import { useMeta, useReveal } from '../lib/hooks'
import { unitFor, useInquiry } from '../state/inquiry'
import NotFound from './NotFound'
import '../styles/atlas.css'

interface Shot {
  label: string
  visual: Visual
  focus?: string
  zoom?: number
}

function Gallery({ shots, name }: { shots: Shot[]; name: string }) {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const shot = shots[i]

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!zoom || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}% ${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
  }
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + shots.length) % shots.length
    setI(n)
    setZoom(false)
    thumbs.current[n]?.focus()
  }

  return (
    <div className="vgal">
      <div
        className={`vgal__stage ${zoom ? 'is-zoomed' : ''}`}
        onPointerMove={onMove}
        onClick={() => setZoom((z) => !z)}
        style={{ ['--zo' as string]: origin }}
      >
        <div className="vgal__img" key={i}>
          <Photo visual={shot.visual} priority={i === 0} sizes="(min-width: 900px) 55vw, 100vw" focus={shot.focus} zoom={shot.zoom} />
        </div>
        <button
          type="button"
          className="vgal__zoom"
          aria-pressed={zoom}
          onClick={(e) => {
            e.stopPropagation()
            setZoom((z) => !z)
          }}
        >
          {zoom ? 'Close magnifier' : 'Magnify'}
        </button>
        <p className="vgal__cap label">
          {String(i + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')} — {shot.label}
        </p>
      </div>
      <div className="vgal__thumbs" role="group" aria-label={`${name} images`} onKeyDown={onKey}>
        {shots.map((s, n) => (
          <button
            key={n}
            ref={(el) => {
              thumbs.current[n] = el
            }}
            type="button"
            className="vgal__thumb"
            aria-pressed={n === i}
            aria-label={`Show image ${n + 1}: ${s.label}`}
            tabIndex={n === i ? 0 : -1}
            onClick={() => {
              setI(n)
              setZoom(false)
            }}
          >
            <Photo visual={s.visual} ratio="4 / 5" sizes="120px" focus={s.focus} zoom={s.zoom} decorative />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function VarietyPage() {
  const { slug } = useParams()
  const v = slug ? varietyBySlug[slug] : undefined
  const { add, has } = useInquiry()
  const [qty, setQty] = useState(5)
  const [pack, setPack] = useState<string>(v?.packaging[0] ?? '')
  const ref = useReveal<HTMLDivElement>([slug])
  useMeta({
    title: v ? `${v.name} ${v.common}` : 'Variety not found',
    description: v ? `${v.name} ${v.common} (${v.botanical}). ${v.description} Illustrative specification for professional buyers.` : 'This variety could not be found.',
    path: `/atlas/${slug}`,
  })
  if (!v) return <NotFound />

  const c = collectionBySlug[v.collection]
  const shots: Shot[] = [
    { label: 'Full bloom', visual: v.visual },
    { label: 'Petal detail', visual: v.visual, focus: '52% 42%', zoom: 1.9 },
    { label: 'Form & silhouette', visual: v.visual, focus: '50% 70%', zoom: 1.35 },
    { label: `${c.name} collection`, visual: c.detail },
  ]
  const inPalettes = palettes.filter((p) => p.varieties.includes(v.slug))
  const sameFamily = varieties.filter((x) => x.collection === v.collection && x.slug !== v.slug)
  const sameColour = varieties.filter((x) => x.collection !== v.collection && x.colors.some((cc) => v.colors.includes(cc)))
  const related = [...sameFamily.slice(0, 2), ...sameColour.slice(0, 2)]
  const unit = unitFor(v.slug)

  return (
    <div ref={ref} className="variety" style={{ ['--accent' as string]: c.accent }} key={v.slug}>
      <div className="wrap variety__crumbs">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/atlas', label: 'Flower Atlas' }, { to: `/collections/${c.slug}`, label: c.name }, { label: v.name }]} />
      </div>

      <div className="wrap variety__layout">
        <Gallery shots={shots} name={`${v.name} ${v.common}`} />

        <div className="variety__info">
          <p className="label variety__id">
            <Link to={`/collections/${c.slug}`}>
              <span className="numeral">{c.number}</span> · {c.name}
            </Link>
            {v.form === 'potted' && <span className="variety__tag">Potted plant</span>}
          </p>
          <h1 className="display variety__name">{v.name}</h1>
          <p className="variety__common">{v.common}</p>
          <p className="botanical variety__bot">{v.botanical}</p>

          <p className="variety__desc">{v.description}</p>

          <p className="variety__colour">
            <span className="variety__swatch" style={{ background: v.swatch }} aria-hidden="true" />
            <span>
              <span className="label label--muted">Colour · {v.colors.map((x) => COLOR_LABELS[x]).join(' / ')}</span>
              <span className="voice">{v.colorNote}</span>
            </span>
          </p>

          <div className="variety__order">
            <label className="field">
              <span className="field__label">Packaging format</span>
              <select value={pack} onChange={(e) => setPack(e.target.value)}>
                {v.packaging.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <div className="field">
              <span className="field__label" id="qty-label">
                Sample inquiry quantity
              </span>
              <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(500, Math.round(n) || 1)))} label={`Quantity in ${unit}`} unit={unit} />
            </div>
            <button type="button" className={`addbtn variety__add ${has(v.slug) ? 'is-added' : ''}`} onClick={() => add(v.slug, qty, pack)}>
              <span className="addbtn__icon" aria-hidden="true">
                <svg viewBox="0 0 12 12">
                  <path d="M1 6h10M6 1v10" stroke="currentColor" />
                </svg>
              </span>
              {has(v.slug) ? 'Add more to wholesale inquiry' : 'Add to wholesale inquiry'}
            </button>
            <p className="small muted">Indicative quantities for a sourcing conversation — no prices, stock or orders. Portfolio demonstration.</p>
          </div>

          <dl className="spec">
            <div>
              <dt>Flower family</dt>
              <dd>
                {c.name} <span className="botanical muted">({c.genus})</span>
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{v.type}</dd>
            </div>
            <div>
              <dt>Form</dt>
              <dd>{v.form === 'cut' ? 'Cut flower' : 'Potted plant'}</dd>
            </div>
            <div>
              <dt>{v.stem ? 'Stem length' : 'Pot size'}</dt>
              <dd>{v.stem ? `${v.stem[0]}–${v.stem[1]} cm, illustrative range` : `${v.pot} cm pot`}</dd>
            </div>
            <div>
              <dt>Seasonal context</dt>
              <dd>
                {seasonsOf(v)
                  .map((s) => SEASON_LABELS[s])
                  .join(', ')}
                {peakMonths(v).length > 0 && <span className="muted"> · typical peak {peakMonths(v).join(', ')}</span>}
              </dd>
            </div>
            <div>
              <dt>Programme</dt>
              <dd>{TIER_LABELS[tierOf(v)]}</dd>
            </div>
            <div>
              <dt>Applications</dt>
              <dd>{v.applications.map((a) => APPLICATION_LABELS[a]).join(', ')}</dd>
            </div>
            <div>
              <dt>Packaging examples</dt>
              <dd>{v.packaging.join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="wrap section-sm variety__avail" aria-labelledby="av-title">
        <div className="variety__avail-head">
          <h2 id="av-title" className="h3">
            Illustrative availability
          </h2>
          <AvailabilityLegend />
        </div>
        <AvailabilityStrip variety={v} current={new Date().getMonth()} />
        <PortfolioNote>Availability is an illustrative example of seasonal planning — not a production schedule or stock commitment.</PortfolioNote>
      </section>

      {inPalettes.length > 0 && (
        <section className="wrap variety__pals" aria-label="Palettes featuring this variety">
          <p className="label label--muted">Featured in</p>
          <ul role="list">
            {inPalettes.map((p) => (
              <li key={p.slug}>
                <Link to={`/palette-studio?p=${p.slug}`} className="chip">
                  <span className="coll__pal-sw" aria-hidden="true">
                    {p.swatches.slice(0, 3).map((s) => (
                      <span key={s.hex} style={{ background: s.hex }} />
                    ))}
                  </span>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section-sm bg-porcelain" aria-labelledby="rel-title">
        <div className="wrap">
          <div className="variety__relhead">
            <h2 id="rel-title" className="h2">
              Related <span className="voice">varieties</span>
            </h2>
            <TextLink to="/atlas">Back to the Atlas</TextLink>
          </div>
          <ul className="variety__rel" role="list">
            {related.map((r) => (
              <li key={r.slug} data-reveal="rise">
                <VarietyTile v={r} sizes="(min-width: 900px) 23vw, 45vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
