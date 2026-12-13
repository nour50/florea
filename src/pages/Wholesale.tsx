import { Link } from 'react-router-dom'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { ButtonLink, PortfolioNote, TextLink } from '../components/ui'
import { segments, V } from '../data/content'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/pages.css'

const SERVICES = [
  { t: 'Wholesale sourcing', d: 'A single point of contact for sourcing across collections, with variety-level information to support confident decisions.' },
  { t: 'Product consistency', d: 'Agreed grades — stem length, head size, bud stage — so what is specified is what arrives.' },
  { t: 'Seasonal planning', d: 'Forward conversations around peak periods and short-season crops, with honest guidance on what is realistic.' },
  { t: 'Product selection', d: 'Help choosing varieties by palette, form and application, including suggested alternatives when availability shifts.' },
  { t: 'Packaging considerations', d: 'Formats matched to the route and the customer: sleeved bunches, hydrated packs, dry-packed boxes or retail-ready pots.' },
  { t: 'Distribution coordination', d: 'Working alongside logistics partners so flowers leave the greenhouse at the right time to arrive fresh.' },
  { t: 'Buyer relationships', d: 'Regular, two-way communication: forecasts and feedback from buyers, crop updates from the grower.' },
]

export default function Wholesale() {
  useMeta({
    title: 'Wholesale',
    description: 'How a professional flower grower can support florists, distributors, garden centres, retailers and hospitality buyers — an illustrative wholesale experience.',
    path: '/wholesale',
  })
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className="whole">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Wholesale' }]}
        kicker="From greenhouse to market"
        title={'Grown for the people who\ncreate with *flowers.*'}
        className="whole__head"
      >
        <p className="lede">
          A commercial grower’s website should do more than show beautiful flowers. It should explain how the business supports each kind of buyer — and make starting a
          conversation effortless.
        </p>
        <div className="whole__ctas">
          <ButtonLink to="/inquiry">Start a wholesale inquiry</ButtonLink>
          <TextLink to="/partner">Partnership enquiries</TextLink>
        </div>
      </PageHead>

      <div className="whole__banner" data-reveal="mask">
        <Photo visual={V.wholesale} sizes="100vw" />
      </div>

      <section className="wrap section whole__services" aria-labelledby="svc-title">
        <h2 id="svc-title" className="h2 whole__svc-title">
          What a partnership <span className="voice">includes</span>
        </h2>
        <ol className="whole__svc" role="list">
          {SERVICES.map((s, i) => (
            <li key={s.t} data-reveal="rise">
              <span className="numeral">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h4">{s.t}</h3>
              <p className="muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="whole__segs bg-porcelain" aria-labelledby="seg-title">
        <div className="wrap section-sm">
          <h2 id="seg-title" className="label label--muted">
            Five kinds of buyer, five sets of needs
          </h2>
        </div>
        {segments.map((s, i) => (
          <article key={s.slug} id={s.slug} className={`seg wrap ${i % 2 ? 'seg--flip' : ''}`}>
            <div className="seg__media" data-reveal="mask">
              <Photo visual={s.visual} sizes="(min-width: 900px) 45vw, 100vw" ratio={i % 2 ? '4 / 5' : '5 / 4'} />
            </div>
            <div className="seg__text" data-reveal="rise">
              <p className="numeral seg__n">0{i + 1}</p>
              <h3 className="h1">{s.title}</h3>
              <p className="seg__short voice">{s.short}</p>
              <p className="muted">{s.needs}</p>
              <ul className="seg__points" role="list">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link to={`/inquiry?type=${s.slug}`} className="textlink">
                <span className="textlink__label">Inquire as {s.title.split(' ')[0].toLowerCase()}</span>
              </Link>
            </div>
          </article>
        ))}
        <div className="wrap section-sm">
          <PortfolioNote>All services describe how a real grower could present its offer. FLORÉA is a fictional portfolio concept and provides no actual services.</PortfolioNote>
        </div>
      </section>

      <section className="wrap section whole__how" aria-labelledby="how-title">
        <h2 id="how-title" className="display">
          How an inquiry <span className="voice">works</span>
        </h2>
        <ol className="whole__steps" role="list">
          {[
            ['Select', 'Add varieties from the Atlas or Palette Studio to your inquiry list, with indicative quantities and packaging.'],
            ['Describe', 'Tell us about your business, the period you are planning for and where flowers need to go.'],
            ['Review', 'Check everything in one place before sending — every step remains editable.'],
            ['Converse', 'In a live deployment, the grower would reply to discuss availability, grades and logistics.'],
          ].map(([t, d], i) => (
            <li key={t} data-reveal="rise" style={{ ['--delay' as string]: `${i * 90}ms` }}>
              <span className="whole__stepn numeral">{i + 1}</span>
              <h3 className="h3">{t}</h3>
              <p className="muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="whole__ctas">
          <ButtonLink to="/inquiry">Begin your inquiry</ButtonLink>
          <TextLink to="/atlas">Browse the Atlas first</TextLink>
        </div>
      </section>
    </div>
  )
}
