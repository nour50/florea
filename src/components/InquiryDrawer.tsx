import { Link, useNavigate } from 'react-router-dom'
import { varietyBySlug, sizeLabel } from '../data/varieties'
import { useFocusTrap, useScrollLock } from '../lib/hooks'
import { unitFor, useInquiry } from '../state/inquiry'
import { Monogram } from './Brand'
import { Photo } from './Photo'
import { QtyStepper } from './ui'

export function InquiryList({ onNavigate, dense }: { onNavigate?: () => void; dense?: boolean }) {
  const { items, update, remove } = useInquiry()
  return (
    <ul className={`ilist ${dense ? 'ilist--dense' : ''}`} role="list">
      {items.map((it) => {
        const v = varietyBySlug[it.slug]
        if (!v) return null
        const name = `${v.name} ${v.common}`
        return (
          <li key={it.slug} className="ilist__item">
            <Link to={`/atlas/${v.slug}`} className="ilist__thumb" onClick={onNavigate} tabIndex={-1} aria-hidden="true">
              <Photo visual={v.visual} ratio="4 / 5" sizes="96px" decorative />
            </Link>
            <div className="ilist__body">
              <div className="ilist__head">
                <div>
                  <h3 className="ilist__name">
                    <Link to={`/atlas/${v.slug}`} onClick={onNavigate}>
                      {v.name} <span className="muted">{v.common}</span>
                    </Link>
                  </h3>
                  <p className="small muted botanical">{v.botanical}</p>
                </div>
                <button type="button" className="ilist__remove" onClick={() => remove(it.slug)} aria-label={`Remove ${name} from inquiry`}>
                  Remove
                </button>
              </div>
              <div className="ilist__controls">
                <QtyStepper value={it.qty} onChange={(n) => update(it.slug, { qty: n })} label={`Quantity of ${name}`} unit={unitFor(it.slug)} />
                <label className="ilist__pack">
                  <span className="label label--muted">Packaging</span>
                  <select value={it.packaging} onChange={(e) => update(it.slug, { packaging: e.target.value })}>
                    {v.packaging.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
              </div>
              {!dense && <p className="small muted">{sizeLabel(v)} · illustrative</p>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function InquiryDrawer() {
  const { items, drawerOpen, closeDrawer } = useInquiry()
  const ref = useFocusTrap<HTMLDivElement>(drawerOpen, closeDrawer)
  const nav = useNavigate()
  useScrollLock(drawerOpen)

  return (
    <div className={`drawer ${drawerOpen ? 'is-open' : ''}`} inert={!drawerOpen}>
      <div className="drawer__scrim" onClick={closeDrawer} aria-hidden="true" />
      <div ref={ref} className="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="drawer__head">
          <div>
            <p className="label label--muted">Wholesale sourcing</p>
            <h2 id="drawer-title" className="h3">
              Your inquiry <span className="numeral muted">({items.length})</span>
            </h2>
          </div>
          <button type="button" className="drawer__close" onClick={closeDrawer} data-autofocus aria-label="Close inquiry list">
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <Monogram className="drawer__mono" />
            <p className="h4">Nothing selected yet.</p>
            <p className="muted small">
              Browse the Flower Atlas or Palette Studio and add the varieties you would like to discuss. Your selection is kept on this device as you explore.
            </p>
            <div className="drawer__empty-actions">
              <Link to="/atlas" className="btn btn--solid" onClick={closeDrawer}>
                <span className="btn__label">Explore the Flower Atlas</span>
              </Link>
              <Link to="/palette-studio" className="textlink" onClick={closeDrawer}>
                <span className="textlink__label">Open the Palette Studio</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="drawer__scroll">
              <InquiryList onNavigate={closeDrawer} dense />
            </div>
            <div className="drawer__foot">
              <p className="small muted">Quantities are indicative and can be refined in the inquiry. Nothing is ordered or transmitted.</p>
              <button
                type="button"
                className="btn btn--solid btn--wide"
                onClick={() => {
                  closeDrawer()
                  nav('/inquiry')
                }}
              >
                <span className="btn__label">Continue to inquiry</span>
              </button>
              <button type="button" className="textlink drawer__continue" onClick={closeDrawer}>
                <span className="textlink__label">Continue exploring</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export function Toast() {
  const { notice, dismissNotice, openDrawer } = useInquiry()
  return (
    <div className="toast-region" aria-live="polite" role="status">
      {notice && (
        <div className="toast" key={notice.id}>
          <span className="toast__text">{notice.text}</span>
          <button
            type="button"
            className="toast__btn"
            onClick={() => {
              dismissNotice()
              openDrawer()
            }}
          >
            View list
          </button>
        </div>
      )}
    </div>
  )
}
