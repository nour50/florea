import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { PortfolioNote, VarietyTile, Words } from '../components/ui'
import { palettes } from '../data/palettes'
import type { ColorGroup } from '../data/types'
import { COLOR_HEX, COLOR_LABELS, varieties, varietyBySlug } from '../data/varieties'
import { useMeta, useReveal } from '../lib/hooks'
import { useInquiry } from '../state/inquiry'
import '../styles/studio.css'

const GROUPS = Object.keys(COLOR_LABELS) as ColorGroup[]

export default function PaletteStudio() {
  useMeta({
    title: 'The Palette Studio',
    description: 'Explore flowers by colour. Eight curated palettes matched to illustrative varieties, with individual colour exploration and inquiry selection.',
    path: '/palette-studio',
  })
  const [params, setParams] = useSearchParams()
  const pSlug = params.get('p')
  const idx = Math.max(0, palettes.findIndex((p) => p.slug === pSlug))
  const p = palettes[idx]
  const colour = (GROUPS as string[]).includes(params.get('c') ?? '') ? (params.get('c') as ColorGroup) : null
  const { add } = useInquiry()
  // selection is scoped to the palette it was made in
  const [pickState, setPickState] = useState<{ palette: string; set: Set<string> }>({ palette: '', set: new Set() })
  const explorer = useRef<HTMLElement>(null)
  const ref = useReveal<HTMLDivElement>()

  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const choose = (i: number) => setParam('p', palettes[(i + palettes.length) % palettes.length].slug)

  const onRadioKey = (e: React.KeyboardEvent, i: number) => {
    const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + palettes.length) % palettes.length
    choose(n)
    requestAnimationFrame(() => document.getElementById(`pal-${palettes[n].slug}`)?.focus())
  }

  const exploreColour = (g: ColorGroup) => {
    setParam('c', g)
    requestAnimationFrame(() => explorer.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
  }

  const picked = pickState.palette === p.slug ? pickState.set : new Set<string>()
  const setPicked = (fn: Set<string> | ((prev: Set<string>) => Set<string>)) =>
    setPickState((st) => {
      const prev = st.palette === p.slug ? st.set : new Set<string>()
      return { palette: p.slug, set: typeof fn === 'function' ? fn(prev) : fn }
    })

  const list = p.varieties.map((s) => varietyBySlug[s])
  const colourList = colour ? varieties.filter((v) => v.colors.includes(colour)) : []

  const togglePick = (slug: string) =>
    setPicked((prev) => {
      const n = new Set(prev)
      if (n.has(slug)) n.delete(slug)
      else n.add(slug)
      return n
    })

  return (
    <div ref={ref} className="studio">
      <header className="wrap studio__head">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/collections', label: 'Collections' }, { label: 'Palette Studio' }]} />
        <p className="label label--muted">A creative tool for floral designers & buyers</p>
        <Words as="h1" className="mega" text={'The Palette *Studio*'} />
        <p className="lede">Choose a palette to compose an arrangement from matching varieties, then select the flowers you would like to discuss.</p>
      </header>

      <section className="wrap studio__main" aria-label="Palette explorer">
        <div className="studio__rail">
          <p className="label label--muted" id="pal-legend">
            Eight palettes
          </p>
          <div className="studio__list" role="radiogroup" aria-labelledby="pal-legend">
            {palettes.map((pl, i) => (
              <button
                key={pl.slug}
                id={`pal-${pl.slug}`}
                type="button"
                role="radio"
                aria-checked={i === idx}
                tabIndex={i === idx ? 0 : -1}
                className={`studio__pal ${i === idx ? 'is-on' : ''}`}
                onClick={() => choose(i)}
                onKeyDown={(e) => onRadioKey(e, i)}
              >
                <span className="numeral studio__pn">{String(i + 1).padStart(2, '0')}</span>
                <span className="studio__pname">{pl.name}</span>
                <span className="studio__psw" aria-hidden="true">
                  {pl.swatches.map((s) => (
                    <span key={s.hex} style={{ background: s.hex }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="studio__stage" aria-live="polite">
          <div className="studio__comp" key={p.slug}>
            {list.slice(0, 5).map((v, i) => (
              <Link to={`/atlas/${v.slug}`} key={v.slug} className={`studio__ci studio__ci--${i}`} aria-label={`${v.name} ${v.common}`}>
                <Photo visual={v.visual} sizes="(min-width: 900px) 24vw, 50vw" decorative />
                <span className="studio__ci-cap">{v.name}</span>
              </Link>
            ))}
          </div>
          <h2 className="studio__pal-title display" key={`t-${p.slug}`}>
            <span className="visually-hidden">Selected palette: </span>
            {p.name.split(' ')[0]} <span className="voice">{p.name.split(' ').slice(1).join(' ')}</span>
          </h2>
          <div className="studio__note" key={`${p.slug}-n`}>
            <p className="studio__line voice">{p.line}</p>
            <p className="muted">{p.note}</p>
          </div>
        </div>
      </section>

      <section className="wrap studio__swatches" aria-labelledby="sw-title">
        <h2 id="sw-title" className="label label--muted">
          Palette colours — select one to explore it individually
        </h2>
        <ul role="list" className="studio__swl" key={p.slug}>
          {p.swatches.map((s, i) => (
            <li key={s.hex} style={{ ['--i' as string]: i }}>
              <button type="button" className={`swatch ${colour === s.group ? 'is-on' : ''}`} onClick={() => exploreColour(s.group)} aria-pressed={colour === s.group}>
                <span className="swatch__chip" style={{ background: s.hex }} aria-hidden="true" />
                <span className="swatch__name">{s.name}</span>
                <span className="swatch__meta">
                  {COLOR_LABELS[s.group]} · <span className="numeral">{s.hex.toUpperCase()}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-sm studio__match" aria-labelledby="match-title">
        <div className="studio__mhead">
          <div>
            <h2 id="match-title" className="h2">
              {list.length} varieties <span className="voice">for {p.name}</span>
            </h2>
            <p className="muted small">Tick varieties to add several at once, or add them individually.</p>
          </div>
          <div className="studio__bulk">
            <button
              type="button"
              className="btn btn--solid"
              disabled={picked.size === 0}
              onClick={() => {
                picked.forEach((s) => add(s, 1))
                setPicked(new Set())
              }}
            >
              <span className="btn__label">Add selected ({picked.size})</span>
            </button>
            <button type="button" className="textlink" onClick={() => list.forEach((v) => add(v.slug, 1))}>
              <span className="textlink__label">Add whole palette</span>
            </button>
          </div>
        </div>
        <ul className="studio__grid" role="list">
          {list.map((v) => (
            <li key={v.slug} className={`studio__cell ${picked.has(v.slug) ? 'is-picked' : ''}`}>
              <label className="studio__pick">
                <input type="checkbox" checked={picked.has(v.slug)} onChange={() => togglePick(v.slug)} />
                <span>Select {v.name}</span>
              </label>
              <VarietyTile v={v} sizes="(min-width: 900px) 30vw, 45vw" />
            </li>
          ))}
        </ul>
      </section>

      <section ref={explorer} className="studio__explore section-sm" aria-labelledby="ex-title">
        <div className="wrap">
          <h2 id="ex-title" className="h2">
            Explore a single <span className="voice">colour</span>
          </h2>
          <ul className="studio__groups" role="list">
            {GROUPS.map((g) => {
              const n = varieties.filter((v) => v.colors.includes(g)).length
              return (
                <li key={g}>
                  <button type="button" className="chip" aria-pressed={colour === g} onClick={() => setParam('c', colour === g ? null : g)}>
                    <span className="chip__dot" style={{ background: COLOR_HEX[g] }} aria-hidden="true" />
                    {COLOR_LABELS[g]}
                    <span className="chip__count numeral">{n}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          {colour ? (
            <>
              <p className="studio__ccount" aria-live="polite">
                <span className="numeral">{colourList.length}</span> {COLOR_LABELS[colour].toLowerCase()} varieties across all collections ·{' '}
                <Link className="ulink" to={`/atlas?color=${colour}`}>
                  open in the Atlas
                </Link>
              </p>
              <ul className="studio__cgrid" role="list">
                {colourList.map((v) => (
                  <li key={v.slug}>
                    <VarietyTile v={v} sizes="(min-width: 900px) 18vw, 45vw" />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="muted studio__ccount">Choose a colour above, or a swatch from the palette, to see every variety in that tone.</p>
          )}
          <PortfolioNote className="studio__pnote" />
        </div>
      </section>
    </div>
  )
}
