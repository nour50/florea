import { Link } from 'react-router-dom'
import type { Variety } from '../data/types'
import { LEVEL_LABELS, MONTHS, MONTHS_SHORT, levelIn } from '../data/varieties'
import '../styles/calendar.css'

/* Illustrative availability as a real data table: rows are varieties,
   columns are months. Level is shown by bar height and a text label for
   assistive technology — never by colour alone. */
export function Calendar({
  varieties,
  highlight = [],
  caption,
  onMonth,
}: {
  varieties: Variety[]
  highlight?: number[]
  caption: string
  onMonth?: (m: number) => void
}) {
  return (
    <div className="cal" role="region" aria-label={caption} tabIndex={0}>
      <table className="cal__table">
        <caption className="visually-hidden">{caption}. Illustrative only — not real availability.</caption>
        <thead>
          <tr>
            <th scope="col" className="cal__corner label label--muted">
              Variety
            </th>
            {MONTHS_SHORT.map((m, i) => (
              <th key={m} scope="col" className={`cal__mh ${highlight.includes(i) ? 'is-hl' : ''}`}>
                {onMonth ? (
                  <button type="button" className="cal__mbtn" onClick={() => onMonth(i)} aria-pressed={highlight.length === 1 && highlight[0] === i} aria-label={`Show ${MONTHS[i]}`}>
                    {m}
                  </button>
                ) : (
                  <abbr title={MONTHS[i]}>{m}</abbr>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {varieties.map((v) => (
            <tr key={v.slug}>
              <th scope="row" className="cal__rh">
                <Link to={`/atlas/${v.slug}`}>
                  <span className="cal__dot" style={{ background: v.swatch }} aria-hidden="true" />
                  <span className="cal__name">{v.name}</span>
                  <span className="cal__common">{v.common}</span>
                </Link>
              </th>
              {MONTHS.map((m, i) => {
                const l = levelIn(v, i)
                return (
                  <td key={m} className={`cal__c avail__m--${l} ${highlight.includes(i) ? 'is-hl' : ''}`}>
                    <span className="avail__bar" aria-hidden="true" />
                    <span className="visually-hidden">{LEVEL_LABELS[l]}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
