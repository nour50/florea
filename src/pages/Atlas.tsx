import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Monogram } from '../components/Brand'
import { PageHead } from '../components/PageHead'
import { AddToInquiry, PortfolioNote, VarietyTile } from '../components/ui'
import { collectionBySlug, collections } from '../data/collections'
import type { Application, AvailabilityTier, ColorGroup, Form, Season, Variety } from '../data/types'
import {
  APPLICATION_LABELS,
  COLOR_HEX,
  COLOR_LABELS,
  SEASON_LABELS,
  TIER_LABELS,
  levelIn,
  seasonsOf,
  sizeLabel,
  tierOf,
  varieties,
} from '../data/varieties'
import { useFocusTrap, useMeta, useScrollLock } from '../lib/hooks'
import '../styles/atlas.css'

type GroupKey = 'family' | 'color' | 'season' | 'use' | 'form' | 'avail'

interface Option {
  value: string
  label: string
  swatch?: string
}

const NOW = new Date().getMonth()

const GROUPS: { key: GroupKey; label: string; options: Option[]; test: (v: Variety, value: string) => boolean }[] = [
  {
    key: 'family',
    label: 'Flower family',
    options: collections.map((c) => ({ value: c.slug, label: c.name })),
    test: (v, x) => v.collection === x,
  },
  {
    key: 'color',
    label: 'Colour',
    options: (Object.keys(COLOR_LABELS) as ColorGroup[]).map((c) => ({ value: c, label: COLOR_LABELS[c], swatch: COLOR_HEX[c] })),
    test: (v, x) => v.colors.includes(x as ColorGroup),
  },
  {
    key: 'season',
    label: 'Season',
    options: (Object.keys(SEASON_LABELS) as Season[]).map((s) => ({ value: s, label: SEASON_LABELS[s] })),
    test: (v, x) => seasonsOf(v).includes(x as Season),
  },
  {
    key: 'use',
    label: 'Commercial application',
    options: (Object.keys(APPLICATION_LABELS) as Application[]).map((a) => ({ value: a, label: APPLICATION_LABELS[a] })),
    test: (v, x) => v.applications.includes(x as Application),
  },
  {
    key: 'form',
    label: 'Form',
    options: [
      { value: 'cut', label: 'Cut flowers' },
      { value: 'potted', label: 'Potted plants' },
    ],
    test: (v, x) => v.form === (x as Form),
  },
  {
    key: 'avail',
    label: 'Illustrative availability',
    options: [
      { value: 'now', label: 'In season this month' },
      ...(Object.keys(TIER_LABELS) as AvailabilityTier[]).map((t) => ({ value: t, label: TIER_LABELS[t] })),
    ],
    test: (v, x) => (x === 'now' ? levelIn(v, NOW) >= 2 : tierOf(v) === x),
  },
]

const SORTS = [
  { value: 'atlas', label: 'Atlas order' },
  { value: 'name', label: 'Name, A–Z' },
  { value: 'name-desc', label: 'Name, Z–A' },
  { value: 'now', label: 'In season now' },
  { value: 'stem', label: 'Stem length' },
] as const
type SortKey = (typeof SORTS)[number]['value']

function haystack(v: Variety) {
  const c = collectionBySlug[v.collection]
  return [v.name, v.common, v.botanical, v.type, v.colorNote, c.name, c.genus, ...v.colors.map((x) => COLOR_LABELS[x])].join(' ').toLowerCase()
}
const HAY = Object.fromEntries(varieties.map((v) => [v.slug, haystack(v)]))

function parse(params: URLSearchParams) {
  const sel = {} as Record<GroupKey, string[]>
  for (const g of GROUPS) {
    const valid = new Set(g.options.map((o) => o.value))
    sel[g.key] = (params.get(g.key) ?? '')
      .split(',')
      .filter((x) => valid.has(x))
  }
  const sortParam = params.get('sort') as SortKey | null
  const sort: SortKey = SORTS.some((s) => s.value === sortParam) ? sortParam! : 'atlas'
  return { sel, q: params.get('q') ?? '', sort, view: params.get('view') === 'index' ? 'index' : 'plates' }
}

function matches(v: Variety, sel: Record<GroupKey, string[]>, q: string, skip?: GroupKey) {
  if (q) {
    const terms = q.toLowerCase().trim().split(/\s+/)
    if (!terms.every((t) => HAY[v.slug].includes(t))) return false
  }
  return GROUPS.every((g) => g.key === skip || sel[g.key].length === 0 || sel[g.key].some((x) => g.test(v, x)))
}

function Filters({
  sel,
  q,
  toggle,
  idPrefix,
}: {
  sel: Record<GroupKey, string[]>
  q: string
  toggle: (g: GroupKey, value: string) => void
  idPrefix: string
}) {
  return (
    <div className="filters">
      {GROUPS.map((g) => (
        <fieldset key={g.key} className="filters__group">
          <legend className="label filters__legend">
            {g.label}
            {sel[g.key].length > 0 && <span className="filters__badge numeral">{sel[g.key].length}</span>}
          </legend>
          <div className={`filters__opts ${g.key === 'color' ? 'filters__opts--color' : ''}`}>
            {g.options.map((o) => {
              // count = results if this option were the group's selection (others kept)
              const n = varieties.filter((v) => matches(v, sel, q, g.key) && g.test(v, o.value)).length
              const id = `${idPrefix}-${g.key}-${o.value}`
              const checked = sel[g.key].includes(o.value)
              return (
                <label key={o.value} htmlFor={id} className={`fopt ${checked ? 'is-on' : ''} ${n === 0 && !checked ? 'is-empty' : ''}`}>
                  <input id={id} type="checkbox" checked={checked} onChange={() => toggle(g.key, o.value)} />
                  {o.swatch && <span className="chip__dot" style={{ background: o.swatch }} aria-hidden="true" />}
                  <span className="fopt__label">{o.label}</span>
                  <span className="fopt__count numeral" aria-label={`${n} results`}>
                    {n}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}

export default function Atlas() {
  useMeta({
    title: 'The Flower Atlas',
    description: 'Search and filter thirty illustrative flower varieties by family, colour, season, commercial application, form and availability.',
    path: '/atlas',
  })
  const [params, setParams] = useSearchParams()
  const { sel, q, sort, view } = parse(params)
  const [drawer, setDrawer] = useState(false)
  const closeDrawer = () => setDrawer(false)
  const drawerRef = useFocusTrap<HTMLDivElement>(drawer, closeDrawer)
  useScrollLock(drawer)

  const write = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params)
    mutate(next)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const toggle = (g: GroupKey, value: string) =>
    write((p) => {
      const cur = new Set(sel[g])
      if (cur.has(value)) cur.delete(value)
      else cur.add(value)
      if (cur.size) p.set(g, Array.from(cur).join(','))
      else p.delete(g)
    })

  const clearAll = () =>
    write((p) => {
      GROUPS.forEach((g) => p.delete(g.key))
      p.delete('q')
    })

  const results = useMemo(() => {
    const list = varieties.filter((v) => matches(v, sel, q))
    const order = new Map(varieties.map((v, i) => [v.slug, i]))
    const sorted = [...list]
    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name))
    if (sort === 'now') sorted.sort((a, b) => levelIn(b, NOW) - levelIn(a, NOW) || order.get(a.slug)! - order.get(b.slug)!)
    if (sort === 'stem') sorted.sort((a, b) => (b.stem?.[1] ?? 0) - (a.stem?.[1] ?? 0))
    return sorted
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const active = GROUPS.flatMap((g) => sel[g.key].map((value) => ({ g: g.key, value, label: g.options.find((o) => o.value === value)!.label })))
  const activeCount = active.length + (q ? 1 : 0)

  return (
    <div className="atlas">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { to: '/collections', label: 'Collections' }, { label: 'Flower Atlas' }]}
        kicker="A living botanical catalogue"
        title={'The Flower *Atlas*'}
        titleClass="mega"
        className="atlas__head"
      >
        <p className="lede">Thirty illustrative varieties across six collections. Combine filters freely — every selection is reflected in the address bar, so a view can be shared.</p>
        <PortfolioNote />
      </PageHead>

      <div className="wrap atlas__layout">
        <aside className="atlas__side" aria-label="Filters">
          <div className="atlas__side-inner">
            <Filters sel={sel} q={q} toggle={toggle} idPrefix="d" />
          </div>
        </aside>

        <section className="atlas__main" aria-labelledby="atlas-results-title">
          <h2 id="atlas-results-title" className="visually-hidden">
            Varieties
          </h2>
          <div className="atlas__bar">
            <label className="atlas__search">
              <span className="visually-hidden">Search varieties</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" />
                <path d="M13 13l5 5" stroke="currentColor" />
              </svg>
              <input
                type="search"
                placeholder="Search by name, botanical name or colour"
                value={q}
                onChange={(e) =>
                  write((p) => {
                    if (e.target.value) p.set('q', e.target.value)
                    else p.delete('q')
                  })
                }
              />
            </label>
            <button type="button" className="atlas__filter-btn" onClick={() => setDrawer(true)} aria-haspopup="dialog">
              Filters{activeCount > 0 && <span className="filters__badge numeral">{activeCount}</span>}
            </button>
            <div className="atlas__tools">
              <p id="atlas-results" className="atlas__count" aria-live="polite">
                <span className="numeral">{results.length}</span> {results.length === 1 ? 'variety' : 'varieties'}
              </p>
              <label className="atlas__sort">
                <span className="label label--muted">Sort</span>
                <select className="select" value={sort} onChange={(e) => write((p) => (e.target.value === 'atlas' ? p.delete('sort') : p.set('sort', e.target.value)))}>
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="atlas__view" role="group" aria-label="Layout">
                <button type="button" aria-pressed={view === 'plates'} onClick={() => write((p) => p.delete('view'))}>
                  Plates
                </button>
                <button type="button" aria-pressed={view === 'index'} onClick={() => write((p) => p.set('view', 'index'))}>
                  Index
                </button>
              </div>
            </div>
          </div>

          {activeCount > 0 && (
            <div className="atlas__active">
              <ul role="list" aria-label="Active filters">
                {q && (
                  <li>
                    <button type="button" className="chip is-on" onClick={() => write((p) => p.delete('q'))} aria-label={`Remove search “${q}”`}>
                      “{q}” <span aria-hidden="true">×</span>
                    </button>
                  </li>
                )}
                {active.map((a) => (
                  <li key={a.g + a.value}>
                    <button type="button" className="chip is-on" onClick={() => toggle(a.g, a.value)} aria-label={`Remove filter ${a.label}`}>
                      {a.label} <span aria-hidden="true">×</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="atlas__clear" onClick={clearAll}>
                Clear all
              </button>
            </div>
          )}

          {results.length === 0 ? (
            <div className="atlas__empty">
              <Monogram className="atlas__empty-mono" />
              <h2 className="h2">
                Nothing in bloom <span className="voice">here.</span>
              </h2>
              <p className="muted">No varieties match this combination. Try removing a filter, or explore by palette instead.</p>
              <div className="atlas__empty-actions">
                <button type="button" className="btn btn--solid" onClick={clearAll}>
                  <span className="btn__label">Clear all filters</span>
                </button>
                <Link to="/palette-studio" className="textlink">
                  <span className="textlink__label">Open the Palette Studio</span>
                </Link>
              </div>
            </div>
          ) : view === 'plates' ? (
            <ul className="atlas__grid" role="list">
              {results.map((v, i) => (
                <li key={v.slug} className="atlas__cell" style={{ ['--i' as string]: Math.min(i, 12) }}>
                  <VarietyTile v={v} sizes="(min-width: 1200px) 24vw, (min-width: 600px) 40vw, 90vw" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="atlas__index" role="region" aria-label="Variety index" tabIndex={0}>
              <table>
                <caption className="visually-hidden">Variety index — illustrative attributes</caption>
                <thead>
                  <tr>
                    <th scope="col">Variety</th>
                    <th scope="col">Botanical name</th>
                    <th scope="col">Colour</th>
                    <th scope="col">Size</th>
                    <th scope="col">Seasons</th>
                    <th scope="col">
                      <span className="visually-hidden">Add to inquiry</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((v) => (
                    <tr key={v.slug}>
                      <th scope="row">
                        <Link to={`/atlas/${v.slug}`} className="atlas__iname">
                          <span className="cal__dot" style={{ background: v.swatch }} aria-hidden="true" />
                          <span>
                            {v.name}
                            <span className="muted small"> {v.common}</span>
                          </span>
                        </Link>
                      </th>
                      <td className="botanical">{v.botanical}</td>
                      <td>{v.colors.map((c) => COLOR_LABELS[c]).join(', ')}</td>
                      <td className="nowrap">{sizeLabel(v)}</td>
                      <td>{seasonsOf(v).map((s) => SEASON_LABELS[s]).join(', ')}</td>
                      <td>
                        <AddToInquiry slug={v.slug} compact />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Mobile filter drawer */}
      <div className={`fdrawer ${drawer ? 'is-open' : ''}`} inert={!drawer}>
        <div className="drawer__scrim" onClick={closeDrawer} aria-hidden="true" />
        <div ref={drawerRef} className="fdrawer__panel" role="dialog" aria-modal="true" aria-labelledby="fdrawer-title">
          <div className="fdrawer__head">
            <h2 id="fdrawer-title" className="h3">
              Filters
            </h2>
            <button type="button" className="drawer__close" onClick={closeDrawer} data-autofocus aria-label="Close filters">
              <svg viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" />
              </svg>
            </button>
          </div>
          <div className="fdrawer__body">
            <Filters sel={sel} q={q} toggle={toggle} idPrefix="m" />
          </div>
          <div className="fdrawer__foot">
            <button type="button" className="textlink" onClick={clearAll} disabled={activeCount === 0}>
              <span className="textlink__label">Clear all</span>
            </button>
            <button type="button" className="btn btn--solid" onClick={closeDrawer}>
              <span className="btn__label">
                Show {results.length} {results.length === 1 ? 'variety' : 'varieties'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
