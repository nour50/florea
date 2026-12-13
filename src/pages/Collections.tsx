import { Link } from 'react-router-dom'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { ButtonLink, PortfolioNote, TextLink } from '../components/ui'
import { collections } from '../data/collections'
import { varieties } from '../data/varieties'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/pages.css'

/* A contact sheet: six collections laid out with deliberately different
   proportions, like prints pinned to a studio wall. */
const LAYOUT = ['cs--a', 'cs--b', 'cs--c', 'cs--d', 'cs--e', 'cs--f']
const RATIO = ['4 / 5', '3 / 4', '1 / 1', '5 / 4', '3 / 4', '2 / 3']

export default function Collections() {
  useMeta({
    title: 'Collections',
    description: 'Six illustrative flower collections — roses, tulips, ranunculus, peonies, chrysanthemums and orchids — presented for professional buyers.',
    path: '/collections',
  })
  const ref = useReveal<HTMLDivElement>()
  return (
    <>
      <PageHead crumbs={[{ to: '/', label: 'Home' }, { label: 'Collections' }]} kicker="Six illustrative collections" title={'The *Collections*'} titleClass="mega">
        <p className="lede">
          Each collection gathers varieties chosen for form, colour and character, with the practical detail a professional buyer needs: seasonality, grades and how
          they are typically packed.
        </p>
        <PortfolioNote />
      </PageHead>

      <div ref={ref} className="wrap cs">
        {collections.map((c, i) => {
          const count = varieties.filter((v) => v.collection === c.slug).length
          return (
            <article key={c.slug} className={`cs__item ${LAYOUT[i]}`} data-reveal="rise">
              <Link to={`/collections/${c.slug}`} className="cs__link">
                <div className="cs__media" style={{ ['--tint' as string]: c.wash }}>
                  <Photo visual={c.visual} ratio={RATIO[i]} sizes="(min-width: 900px) 40vw, 90vw" decorative />
                </div>
                <div className="cs__meta">
                  <span className="cs__num numeral">{c.number}</span>
                  <div>
                    <h2 className="h2 cs__name">{c.name}</h2>
                    <p className="botanical muted">{c.genus}</p>
                  </div>
                </div>
                <p className="cs__tag">{c.tagline}</p>
                <p className="label label--muted">{count} varieties in the Atlas</p>
              </Link>
            </article>
          )
        })}
      </div>

      <section className="wrap cs-tools section-sm">
        <div className="cs-tools__item">
          <p className="label label--muted">Browse by attribute</p>
          <h2 className="h3">The Flower Atlas</h2>
          <p className="muted">Search and filter all thirty varieties by colour, season, form and commercial application.</p>
          <ButtonLink to="/atlas">Open the Atlas</ButtonLink>
        </div>
        <div className="cs-tools__item">
          <p className="label label--muted">Browse by colour</p>
          <h2 className="h3">The Palette Studio</h2>
          <p className="muted">Start from a palette and discover the varieties across every collection that belong to it.</p>
          <TextLink to="/palette-studio">Open the Palette Studio</TextLink>
        </div>
      </section>
    </>
  )
}
