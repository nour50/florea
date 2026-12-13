import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { collections } from '../data/collections'
import { useInquiry } from '../state/inquiry'
import { Monogram, Wordmark } from './Brand'
import { MobileMenu } from './MobileMenu'
import { Photo } from './Photo'

const LEFT = [
  { to: '/cultivation', label: 'Our Cultivation' },
  { to: '/seasons', label: 'Seasonality' },
]
const RIGHT = [
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/story', label: 'Our Story' },
]

export function Header() {
  const { count, openDrawer } = useInquiry()
  const [compact, setCompact] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [panel, setPanel] = useState(false)
  const [menu, setMenu] = useState(false)
  const [bump, setBump] = useState(false)
  const loc = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  const panelBtn = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef(0)
  const prevCount = useRef(count)

  // compact + hide-on-scroll-down
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setCompact(y > 40)
        setHidden(y > 400 && y > last + 4)
        if (y < last - 4) setHidden(false)
        last = y
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // close panels on navigation
  useEffect(() => {
    setPanel(false)
    setMenu(false)
  }, [loc.pathname])

  // gently mark the basket when something is added
  useEffect(() => {
    if (count > prevCount.current) {
      setBump(true)
      const t = setTimeout(() => setBump(false), 700)
      prevCount.current = count
      return () => clearTimeout(t)
    }
    prevCount.current = count
  }, [count])

  // Collections panel: Escape and outside click
  useEffect(() => {
    if (!panel) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPanel(false)
        panelBtn.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!panelRef.current?.contains(t) && !panelBtn.current?.contains(t)) setPanel(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [panel])

  const hoverOpen = () => {
    window.clearTimeout(hoverTimer.current)
    if (window.matchMedia('(hover: hover)').matches) setPanel(true)
  }
  const hoverClose = () => {
    hoverTimer.current = window.setTimeout(() => setPanel(false), 220)
  }

  const collectionsActive = /^\/(collections|atlas|palette-studio)/.test(loc.pathname)

  return (
    <>
      <header className={`header ${compact ? 'is-compact' : ''} ${hidden && !panel ? 'is-hidden' : ''} ${panel ? 'has-panel' : ''}`}>
        <div className="header__inner wrap">
          <nav className="header__nav header__nav--left" aria-label="Primary">
            <ul role="list">
              <li onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
                <button
                  ref={panelBtn}
                  type="button"
                  className={`navlink ${collectionsActive ? 'is-active' : ''}`}
                  aria-expanded={panel}
                  aria-controls="collections-panel"
                  onClick={() => setPanel((p) => !p)}
                >
                  Collections
                  <svg className="navlink__chev" viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" />
                  </svg>
                </button>
              </li>
              {LEFT.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => `navlink ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button type="button" className="header__menu-btn" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(true)}>
            <span className="header__menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="header__menu-label">Menu</span>
          </button>

          <Link to="/" className="header__brand" aria-label="floréa. — home">
            <Wordmark />
          </Link>

          <div className="header__right">
          <nav className="header__nav header__nav--right" aria-label="Secondary">
            <ul role="list">
              {RIGHT.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => `navlink ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <button type="button" className={`basket ${bump ? 'is-bump' : ''}`} onClick={openDrawer} aria-label={`Wholesale inquiry, ${count} ${count === 1 ? 'variety' : 'varieties'} selected`}>
              <span className="basket__label">Inquiry</span>
              <span className="basket__count numeral" aria-hidden="true">
                {count}
              </span>
            </button>
            <Link to="/partner" className="btn btn--solid btn--small header__cta">
              <span className="btn__label">Become a Partner</span>
            </Link>
          </div>
          </div>
        </div>

        <div
          id="collections-panel"
          ref={panelRef}
          className={`cpanel ${panel ? 'is-open' : ''}`}
          onMouseEnter={hoverOpen}
          onMouseLeave={hoverClose}
          inert={!panel}
        >
          <div className="cpanel__inner wrap">
            <div className="cpanel__intro">
              <Monogram className="cpanel__mono" />
              <p className="label label--muted">Six illustrative collections</p>
              <p className="cpanel__lede voice">Discover the flowers, then explore them by colour or by season.</p>
              <ul className="cpanel__tools" role="list">
                <li>
                  <Link to="/collections">All collections</Link>
                </li>
                <li>
                  <Link to="/atlas">The Flower Atlas</Link>
                </li>
                <li>
                  <Link to="/palette-studio">The Palette Studio</Link>
                </li>
              </ul>
            </div>
            <ul className="cpanel__list" role="list">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`} className="cpanel__item">
                    <Photo visual={c.visual} ratio="3 / 4" sizes="12vw" decorative />
                    <span className="cpanel__num numeral">{c.number}</span>
                    <span className="cpanel__name">{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
