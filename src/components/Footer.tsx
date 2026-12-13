import { Link } from 'react-router-dom'
import { collections } from '../data/collections'
import { Monogram, Wordmark } from './Brand'

export function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  return (
    <footer className="footer bg-green on-dark">
      <div className="wrap footer__top">
        <div className="footer__lead">
          <Monogram className="footer__mono" />
          <h2 className="display footer__title">
            Let’s grow something <em className="voice footer__em">beautiful.</em>
          </h2>
          <div className="footer__cta">
            <Link to="/partner" className="btn btn--light">
              <span className="btn__label">Become a wholesale partner</span>
            </Link>
            <Link to="/inquiry" className="textlink textlink--light">
              <span className="textlink__label">Start an inquiry</span>
            </Link>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <div>
            <h3 className="label footer__h">Collections</h3>
            <ul role="list">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label footer__h">Explore</h3>
            <ul role="list">
              <li>
                <Link to="/atlas">Flower Atlas</Link>
              </li>
              <li>
                <Link to="/palette-studio">Palette Studio</Link>
              </li>
              <li>
                <Link to="/seasons">Seasonal calendar</Link>
              </li>
              <li>
                <Link to="/cultivation">Our Cultivation</Link>
              </li>
              <li>
                <Link to="/journal">Field Notes</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="label footer__h">Trade</h3>
            <ul role="list">
              <li>
                <Link to="/wholesale">Wholesale</Link>
              </li>
              <li>
                <Link to="/inquiry">Wholesale inquiry</Link>
              </li>
              <li>
                <Link to="/partner">Partnership</Link>
              </li>
              <li>
                <Link to="/story">Our Story</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/credits">Image credits</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="wrap footer__mark" aria-hidden="true">
        <Wordmark className="footer__wordmark" />
      </div>

      <div className="wrap footer__base">
        <p className="footer__disclosure small">
          FLORÉA is an independent website design and development concept created by Nour. All brand information, collections, availability examples, and commercial
          experiences are illustrative.
        </p>
        <div className="footer__credit">
          <p className="label">Designed &amp; Developed by Nour</p>
          <button type="button" className="footer__top-btn label" onClick={toTop}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
