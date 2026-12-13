import { Link } from 'react-router-dom'
import { V } from '../data/content'
import { useFocusTrap, useScrollLock } from '../lib/hooks'
import { useInquiry } from '../state/inquiry'
import { Wordmark } from './Brand'
import { Photo } from './Photo'

const ITEMS = [
  { to: '/collections', label: 'Collections' },
  { to: '/atlas', label: 'Flower Atlas' },
  { to: '/palette-studio', label: 'Palette Studio' },
  { to: '/seasons', label: 'Seasonality' },
  { to: '/cultivation', label: 'Our Cultivation' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/journal', label: 'Field Notes' },
  { to: '/story', label: 'Our Story' },
]

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useFocusTrap<HTMLDivElement>(open, onClose)
  const { count, openDrawer } = useInquiry()
  useScrollLock(open)

  return (
    <div
      id="mobile-menu"
      ref={ref}
      className={`mmenu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
    >
      <div className="mmenu__top wrap">
        <Link to="/" className="mmenu__brand" aria-label="Floréa — home" onClick={onClose}>
          <Wordmark />
        </Link>
        <button type="button" className="mmenu__close" onClick={onClose} data-autofocus>
          Close
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" />
          </svg>
        </button>
      </div>

      <div className="mmenu__body wrap">
        <figure className="mmenu__photo">
          <Photo visual={V.hero} sizes="40vw" decorative />
          <figcaption className="label">Ranunculus asiaticus</figcaption>
        </figure>
        <nav aria-label="Mobile">
          <ol className="mmenu__list" role="list">
            {ITEMS.map((it, i) => (
              <li key={it.to} style={{ ['--i' as string]: i }}>
                <Link to={it.to} onClick={onClose} className="mmenu__link">
                  <span className="mmenu__num numeral">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mmenu__label">{it.label}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="mmenu__foot wrap">
        <button
          type="button"
          className="mmenu__basket label"
          onClick={() => {
            onClose()
            openDrawer()
          }}
        >
          Inquiry list · {count}
        </button>
        <Link to="/inquiry" onClick={onClose} className="btn btn--solid">
          <span className="btn__label">Start a wholesale inquiry</span>
        </Link>
      </div>
    </div>
  )
}
