import { Link, useParams } from 'react-router-dom'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { TextLink } from '../components/ui'
import { articleBySlug, articles } from '../data/journal'
import { useMeta, useReveal } from '../lib/hooks'
import NotFound from './NotFound'
import '../styles/pages.css'

export default function ArticlePage() {
  const { slug } = useParams()
  const a = slug ? articleBySlug[slug] : undefined
  const ref = useReveal<HTMLDivElement>([slug])
  useMeta({
    title: a ? a.title : 'Article not found',
    description: a ? a.dek : 'This article could not be found.',
    path: `/journal/${slug}`,
  })
  if (!a) return <NotFound />
  const idx = articles.findIndex((x) => x.slug === a.slug)
  const related = [articles[(idx + 1) % articles.length], articles[(idx + 2) % articles.length]]

  return (
    <article ref={ref} className="article">
      <header className="wrap article__head">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/journal', label: 'Field Notes' }, { label: a.category }]} />
        <p className="label label--muted">
          {a.category} · {a.minutes} min read · Field Notes N° {String(idx + 1).padStart(2, '0')}
        </p>
        <h1 className="display article__title">{a.title}</h1>
        <p className="article__dek voice">{a.dek}</p>
      </header>
      <div className="article__media wrap" data-reveal="mask">
        <Photo visual={a.visual} priority sizes="(min-width: 1200px) 1200px, 100vw" ratio="16 / 9" />
      </div>

      <div className="wrap article__body">
        <aside className="article__aside">
          <p className="label label--muted">Written for FLORÉA</p>
          <p className="small muted">General horticultural knowledge, written for this portfolio concept.</p>
        </aside>
        <div className="article__text">
          {a.body.map((b, i) => {
            if (b.kind === 'h')
              return (
                <h2 key={i} className="h3 article__h">
                  {b.text}
                </h2>
              )
            if (b.kind === 'quote')
              return (
                <blockquote key={i} className="article__quote">
                  <p>{b.text}</p>
                </blockquote>
              )
            if (b.kind === 'list')
              return (
                <ul key={i} className="article__list">
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )
            return (
              <p key={i} className={i === 0 ? 'article__first' : undefined}>
                {b.text}
              </p>
            )
          })}
          <div className="article__end">
            <span className="article__fleuron" aria-hidden="true">
              ❦
            </span>
            <TextLink to="/journal">All Field Notes</TextLink>
          </div>
        </div>
      </div>

      <section className="bg-porcelain section-sm article__related" aria-labelledby="rel-a">
        <div className="wrap">
          <h2 id="rel-a" className="label label--muted">
            Continue reading
          </h2>
          <ul role="list" className="article__rgrid">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/journal/${r.slug}`} className="article__rlink">
                  <div className="article__rmedia">
                    <Photo visual={r.visual} sizes="(min-width: 900px) 20vw, 40vw" ratio="4 / 5" decorative />
                  </div>
                  <div>
                    <p className="label label--muted">
                      {r.category} · {r.minutes} min
                    </p>
                    <h3 className="h3">{r.title}</h3>
                    <p className="small muted">{r.dek}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
