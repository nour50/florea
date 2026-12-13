import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Variety } from '../data/types'
import { LEVEL_LABELS, MONTHS, MONTHS_SHORT, levels, sizeLabel, varietyBySlug } from '../data/varieties'
import { collectionBySlug } from '../data/collections'
import { MAX_QTY, MIN_QTY, useInquiry } from '../state/inquiry'
import { Photo } from './Photo'

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 28 10" aria-hidden="true" focusable="false">
      <path d="M0 5h26M22 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

/** Editorial text link with a hairline that draws on hover */
export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`textlink ${className}`}>
      <span className="textlink__label">{children}</span>
    </Link>
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'solid',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'solid' | 'ghost' | 'light'
  className?: string
}) {
  return (
    <Link to={to} className={`btn btn--${variant} ${className}`}>
      <span className="btn__label">{children}</span>
    </Link>
  )
}

/** Headline split into words; each word rises from a mask when revealed.
    Wrap a word in *asterisks* to set it in the italic voice. */
export function Words({ text, className = '', as: Tag = 'h2', delay = 0, id }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3' | 'p'; delay?: number; id?: string }) {
  const lines = text.split('\n')
  // global word index per line, for the stagger delay
  const offsets = lines.map((_, li) => lines.slice(0, li).reduce((acc, l) => acc + l.split(' ').length, 0))
  return (
    <Tag className={`words ${className}`} data-reveal id={id} aria-label={text.replace(/\*/g, '').replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          <span className="words__line" aria-hidden="true">
            {line.split(' ').map((w, wi) => {
              const italic = /^\*.*\*[.,]?$/.test(w)
              const clean = w.replace(/\*/g, '')
              const i = offsets[li] + wi
              return (
                <Fragment key={wi}>
                  <span className="words__mask">
                    <span className={`words__word ${italic ? 'voice accent-ink' : ''}`} style={{ transitionDelay: `${delay + i * 70}ms` }}>
                      {clean}
                    </span>
                  </span>
                  {wi < line.split(' ').length - 1 ? ' ' : ''}
                </Fragment>
              )
            })}
          </span>
          {li < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </Tag>
  )
}

/** Twelve-month availability strip. Shape (bar height) + label convey level, never colour alone. */
export function AvailabilityStrip({ variety, compact, current }: { variety: Variety; compact?: boolean; current?: number }) {
  const ls = levels(variety)
  return (
    <figure className={`avail ${compact ? 'avail--compact' : ''}`}>
      <ol className="avail__months" role="list" aria-label={`Illustrative availability for ${variety.name} ${variety.common}`}>
        {ls.map((l, i) => (
          <li key={i} className={`avail__m avail__m--${l} ${current === i ? 'is-current' : ''}`}>
            <span className="avail__bar" aria-hidden="true" />
            <span className="avail__label" aria-hidden={compact}>
              {compact ? MONTHS_SHORT[i][0] : MONTHS_SHORT[i]}
            </span>
            <span className="visually-hidden">
              {MONTHS[i]}: {LEVEL_LABELS[l]}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export function AvailabilityLegend({ className = '' }: { className?: string }) {
  return (
    <ul className={`legend ${className}`} role="list" aria-label="Availability legend">
      {([3, 2, 1, 0] as const).map((l) => (
        <li key={l} className={`legend__item avail__m--${l}`}>
          <span className="avail__bar" aria-hidden="true" />
          {LEVEL_LABELS[l]}
        </li>
      ))}
    </ul>
  )
}

export function QtyStepper({ value, onChange, label, unit }: { value: number; onChange: (n: number) => void; label: string; unit: string }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" className="qty__btn" onClick={() => onChange(value - 1)} disabled={value <= MIN_QTY} aria-label={`Decrease ${label}`}>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 6h8" stroke="currentColor" />
        </svg>
      </button>
      <label className="qty__field">
        <span className="visually-hidden">{label}</span>
        <input
          type="number"
          inputMode="numeric"
          min={MIN_QTY}
          max={MAX_QTY}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span className="qty__unit" aria-hidden="true">
          {unit}
        </span>
      </label>
      <button type="button" className="qty__btn" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label={`Increase ${label}`}>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 6h8M6 2v8" stroke="currentColor" />
        </svg>
      </button>
    </div>
  )
}

export function AddToInquiry({ slug, qty = 1, packaging, className = '', compact }: { slug: string; qty?: number; packaging?: string; className?: string; compact?: boolean }) {
  const { add, has } = useInquiry()
  const inList = has(slug)
  const v = varietyBySlug[slug]
  const name = v ? `${v.name} ${v.common}` : slug
  return (
    <button
      type="button"
      className={`addbtn ${compact ? 'addbtn--compact' : ''} ${inList ? 'is-added' : ''} ${className}`}
      onClick={() => add(slug, qty, packaging)}
      aria-label={compact ? `${inList ? 'Add more' : 'Add'} ${name} to inquiry` : undefined}
    >
      <span className="addbtn__icon" aria-hidden="true">
        <svg viewBox="0 0 12 12">
          {inList ? <path d="M2 6.5l2.5 2.5L10 3" fill="none" stroke="currentColor" /> : <path d="M1 6h10M6 1v10" stroke="currentColor" />}
        </svg>
      </span>
      {!compact && <span>{inList ? 'Added — add more' : 'Add to inquiry'}</span>}
    </button>
  )
}

/** A specimen in the catalogue: photograph first, quiet text below. */
export function VarietyTile({ v, index, sizes = '(min-width: 1200px) 25vw, (min-width: 600px) 45vw, 90vw', ratio = '4 / 5' }: { v: Variety; index?: number; sizes?: string; ratio?: string }) {
  const c = collectionBySlug[v.collection]
  return (
    <article className="tile">
      <Link to={`/atlas/${v.slug}`} className="tile__media" tabIndex={-1} aria-hidden="true">
        <Photo visual={v.visual} sizes={sizes} ratio={ratio} decorative />
        <span className="tile__swatch" style={{ background: v.swatch }} />
      </Link>
      <div className="tile__row">
        <Link to={`/atlas/${v.slug}`} className="tile__link">
          <p className="label label--muted">
            {index !== undefined ? `N° ${String(index + 1).padStart(2, '0')} · ` : ''}
            {c.name}
            {v.form === 'potted' ? ' · Potted' : ''}
          </p>
          <h3 className="tile__name">
            {v.name} <span className="tile__common">{v.common}</span>
          </h3>
          <p className="tile__botanical botanical">{v.botanical}</p>
          <p className="tile__size small muted">{sizeLabel(v)}</p>
        </Link>
        <AddToInquiry slug={v.slug} compact className="tile__add" />
      </div>
    </article>
  )
}

export function PortfolioNote({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <p className={`portfolio-note ${className}`}>
      <span className="portfolio-note__mark" aria-hidden="true">
        ◦
      </span>
      {children ?? 'Illustrative portfolio concept — varieties, availability and commercial details are examples, not real inventory.'}
    </p>
  )
}
