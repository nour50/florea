import { Link } from 'react-router-dom'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { articles } from '../data/journal'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/pages.css'

export default function Journal() {
  useMeta({
    title: 'Field Notes',
    description: 'Field Notes — editorial writing on seasonality, greenhouse cultivation, floral design and thoughtful sourcing.',
    path: '/journal',
  })
  const ref = useReveal<HTMLDivElement>()
  const [cover, ...rest] = articles
  return (
    <div ref={ref} className="journal">
      <PageHead crumbs={[{ to: '/', label: 'Home' }, { label: 'Field Notes' }]} kicker="The FLORÉA Journal · Volume I" title={'Field *Notes*'} titleClass="mega">
        <p className="lede">Essays on flowers, light, seasons and the craft of growing — written for people who work with flowers every day.</p>
      </PageHead>

      <article className="wrap jcover" data-reveal="rise">
        <Link to={`/journal/${cover.slug}`} className="jcover__link">
          <div className="jcover__media">
            <Photo visual={cover.visual} priority sizes="(min-width: 900px) 62vw, 100vw" ratio="16 / 10" decorative />
          </div>
          <div className="jcover__text">
            <p className="label label--muted">
              Cover story · {cover.category} · {cover.minutes} min read
            </p>
            <h2 className="display jcover__title">{cover.title}</h2>
            <p className="muted">{cover.dek}</p>
            <span className="textlink">
              <span className="textlink__label">Read the essay</span>
            </span>
          </div>
        </Link>
      </article>

      <section className="wrap section jlist" aria-label="More articles">
        <ol role="list" className="jlist__grid">
          {rest.map((a, i) => (
            <li key={a.slug} className={`jlist__item jlist__item--${i}`} data-reveal="rise">
              <Link to={`/journal/${a.slug}`} className="jlist__link">
                <div className="jlist__media">
                  <Photo visual={a.visual} sizes="(min-width: 900px) 30vw, 90vw" ratio={i % 2 ? '1 / 1' : '3 / 4'} decorative />
                </div>
                <p className="label label--muted">
                  <span className="numeral jlist__n">{String(i + 2).padStart(2, '0')}</span> {a.category} · {a.minutes} min
                </p>
                <h2 className="h3 jlist__title">{a.title}</h2>
                <p className="small muted">{a.dek}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
