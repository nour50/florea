import { useRef, type KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Calendar } from '../components/Calendar'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { AvailabilityLegend, ButtonLink, PortfolioNote, TextLink, VarietyTile, Words } from '../components/ui'
import { collections } from '../data/collections'
import { seasons } from '../data/content'
import type { CollectionSlug, Season } from '../data/types'
import { LEVEL_LABELS, MONTHS, MONTHS_SHORT, SEASON_MONTHS, currentSeason, levelIn, varieties, varietyBySlug } from '../data/varieties'
import { useMeta } from '../lib/hooks'
import '../styles/studio.css'

const ORDER: Season[] = ['spring', 'summer', 'autumn', 'winter']

export default function Seasons() {
  useMeta({
    title: 'Seasons in Bloom',
    description: 'An illustrative seasonal availability calendar: explore flowers by season, by month and by collection to plan wholesale sourcing.',
    path: '/seasons',
  })
  const [params, setParams] = useSearchParams()
  const sParam = params.get('s') as Season | null
  const season: Season = sParam && ORDER.includes(sParam) ? sParam : currentSeason()
  const mRaw = params.get('m')
  const month = mRaw !== null && /^\d+$/.test(mRaw) && +mRaw >= 0 && +mRaw < 12 ? +mRaw : null
  const fam = collections.some((c) => c.slug === params.get('f')) ? (params.get('f') as CollectionSlug) : null
  const info = seasons.find((s) => s.slug === season)!
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const write = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v === null ? next.delete(k) : next.set(k, v)))
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const pickSeason = (s: Season) => write({ s, m: null })
  const pickMonth = (m: number) => {
    if (month === m) return write({ m: null })
    const s = ORDER.find((x) => SEASON_MONTHS[x].includes(m))!
    write({ m: String(m), s })
  }

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + 4) % 4
    pickSeason(ORDER[n])
    tabs.current[n]?.focus()
  }

  const months = month !== null ? [month] : SEASON_MONTHS[season]
  const pool = fam ? varieties.filter((v) => v.collection === fam) : varieties
  const blooming = pool
    .map((v) => ({ v, score: Math.max(...months.map((m) => levelIn(v, m))) }))
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
  const featured = month === null && !fam ? info.feature.map((s) => varietyBySlug[s]) : blooming.slice(0, 6).map((x) => x.v)

  return (
    <div className="seasons" style={{ ['--wash' as string]: info.wash, ['--accent' as string]: info.ink }}>
      <header className="wrap seasons__head">
        <Crumbs items={[{ to: '/', label: 'Home' }, { label: 'Seasonality' }]} />
        <p className="label label--muted">Seasons in Bloom · illustrative calendar</p>
        <Words as="h1" className="display seasons__title" text={'Every season has its\nown *poetry.*'} />
      </header>

      <div className="wrap">
        <div className="seasons__tabs" role="tablist" aria-label="Seasons">
          {ORDER.map((s, i) => {
            const si = seasons.find((x) => x.slug === s)!
            return (
              <button
                key={s}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                id={`tab-${s}`}
                role="tab"
                type="button"
                aria-selected={s === season}
                aria-controls="season-panel"
                tabIndex={s === season ? 0 : -1}
                className="seasons__tab"
                onClick={() => pickSeason(s)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className="numeral">0{i + 1}</span>
                <span className="seasons__tabname">{si.name}</span>
                {s === currentSeason() && <span className="seasons__now label">Now</span>}
              </button>
            )
          })}
        </div>
      </div>

      <section id="season-panel" role="tabpanel" aria-labelledby={`tab-${season}`} className="seasons__panel">
        <div className="wrap seasons__feature" key={season}>
          <div className="seasons__img">
            <Photo visual={info.visual} priority sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div className="seasons__text">
            <h2 className="mega seasons__name">
              {info.name}
              <span className="accent-ink">.</span>
            </h2>
            <p className="seasons__line voice">{info.line}</p>
            <p className="muted">{info.body}</p>
            <p className="label label--muted">
              {SEASON_MONTHS[season].map((m) => MONTHS[m]).join(' · ')} <span className="muted">— northern hemisphere, illustrative</span>
            </p>
          </div>
        </div>

        <div className="wrap seasons__controls">
          <fieldset className="seasons__months">
            <legend className="label label--muted">Month</legend>
            <div className="seasons__mrow">
              {MONTHS_SHORT.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  className={`seasons__m ${SEASON_MONTHS[season].includes(i) ? 'in-season' : ''}`}
                  aria-pressed={month === i}
                  aria-label={MONTHS[i]}
                  onClick={() => pickMonth(i)}
                >
                  {m}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="seasons__fams">
            <legend className="label label--muted">Collection</legend>
            <div className="seasons__frow">
              <button type="button" className="chip" aria-pressed={!fam} onClick={() => write({ f: null })}>
                All
              </button>
              {collections.map((c) => (
                <button key={c.slug} type="button" className="chip" aria-pressed={fam === c.slug} onClick={() => write({ f: fam === c.slug ? null : c.slug })}>
                  {c.name}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="wrap seasons__bloom">
          <h3 className="h3" aria-live="polite">
            {month !== null ? (
              <>
                In bloom in <span className="voice">{MONTHS[month]}</span>
              </>
            ) : (
              <>
                Suggested for <span className="voice">{info.name.toLowerCase()}</span>
              </>
            )}
            <span className="muted small seasons__bcount">
              {' '}
              · {blooming.length} {blooming.length === 1 ? 'variety' : 'varieties'} typically available
              {fam ? ` in ${collections.find((c) => c.slug === fam)!.name}` : ''}
            </span>
          </h3>
          {featured.length ? (
            <ul className="seasons__grid" role="list" key={`${season}-${month}-${fam}`}>
              {featured.map((v, i) => (
                <li key={v.slug} style={{ ['--i' as string]: i }}>
                  <VarietyTile v={v} sizes="(min-width: 900px) 15vw, 45vw" ratio="3 / 4" />
                  {month !== null && <p className="label label--muted seasons__lvl">{LEVEL_LABELS[levelIn(v, month)]} in {MONTHS_SHORT[month]}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted seasons__empty">No varieties from this collection are typically available in this window. Try another month or collection.</p>
          )}
        </div>
      </section>

      <section className="wrap section-sm seasons__calendar" aria-labelledby="cal-h">
        <div className="seasons__calhead">
          <div>
            <h2 id="cal-h" className="h2">
              The year <span className="voice">at a glance</span>
            </h2>
            <p className="muted small">Select a month heading to focus the calendar. Highlighted columns show the current selection.</p>
          </div>
          <AvailabilityLegend />
        </div>
        <Calendar varieties={pool} highlight={months} onMonth={pickMonth} caption={`Illustrative availability calendar${fam ? ` — ${fam}` : ''}`} />
        <PortfolioNote>
          This calendar is an illustrative example of seasonal planning. It does not represent real stock, regional production or verified growing schedules.
        </PortfolioNote>
      </section>

      <section className="wrap seasons__cta section-sm">
        <h2 className="h2">
          Planning a <span className="voice">season ahead?</span>
        </h2>
        <p className="muted">Share your dates, palette and approximate volumes in a wholesale inquiry — the earlier the conversation, the more options there are.</p>
        <div className="seasons__ctas">
          <ButtonLink to="/inquiry">Start seasonal planning</ButtonLink>
          <TextLink to="/palette-studio">Choose a palette first</TextLink>
        </div>
      </section>
    </div>
  )
}
