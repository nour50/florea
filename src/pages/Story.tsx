import { BotanicalPlate } from '../components/BotanicalPlate'
import { Monogram } from '../components/Brand'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { ButtonLink, TextLink, Words } from '../components/ui'
import { V } from '../data/content'
import { collectionBySlug } from '../data/collections'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/pages.css'

const VALUES = [
  { t: 'Appreciation for natural beauty', d: 'Flowers are not decoration added to a business; they are the reason for it. Every decision begins with what will make a flower more beautiful.' },
  { t: 'Attention to detail', d: 'A bud cut a day too early, a sleeve that crushes a petal, a grade that drifts — small details shape what a customer experiences.' },
  { t: 'Thoughtful cultivation', d: 'Growing with patience and observation, and using technology to support judgement rather than replace it.' },
  { t: 'Professional relationships', d: 'Florists, distributors and retailers build their own reputations on the flowers they buy. That trust deserves clear, honest communication.' },
  { t: 'Respect for seasonality', d: 'Working with the rhythm of each crop, and being candid about what each season can and cannot offer.' },
  { t: 'Commercial quality', d: 'Beauty that holds up in the cold chain, in the shop and in the vase. Consistency is a form of care.' },
]

export default function Story() {
  useMeta({
    title: 'Our Story',
    description: 'Cultivation is more than a process. It is a philosophy. The illustrative brand philosophy behind the FLORÉA portfolio concept.',
    path: '/story',
  })
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className="about">
      <header className="wrap about__hero">
        <Crumbs items={[{ to: '/', label: 'Home' }, { label: 'Our Story' }]} />
        <Words as="h1" className="mega about__title" text={'Cultivation is more than a process.\nIt is a *philosophy.*'} />
        <div className="about__hero-media" data-reveal="mask">
          <Photo visual={V.story} priority sizes="(min-width: 900px) 60vw, 100vw" />
        </div>
        <p className="about__hero-cap caption">
          <span className="botanical">Still life, gathered</span>
          <span>Fig. 01</span>
        </p>
      </header>

      <section className="wrap section about__intro">
        <p className="label label--muted" data-reveal="rise">
          About this concept
        </p>
        <div className="about__intro-text" data-reveal="rise">
          <p className="about__big">
            FLORÉA imagines what a commercial flower grower might sound and look like if its website were treated with the same care as its flowers.
          </p>
          <p className="muted">
            It is a fictional brand, created as an independent portfolio concept. There is no founder story here, no invented heritage and no claims about years in business —
            only a point of view about how beauty and commercial professionalism can live in the same place.
          </p>
        </div>
      </section>

      <section className="about__values bg-porcelain section" aria-labelledby="values-title">
        <div className="wrap about__values-grid">
          <div className="about__values-head">
            <Monogram className="about__mono" />
            <h2 id="values-title" className="h1">
              What the brand <span className="voice">believes</span>
            </h2>
            <div className="about__plate" aria-hidden="true">
              <BotanicalPlate motif="peony" tones={['transparent', '#8fa38a']} bare seed="about-peony" />
            </div>
          </div>
          <ol className="about__values-list" role="list">
            {VALUES.map((v, i) => (
              <li key={v.t} data-reveal="rise">
                <span className="numeral about__vn">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="h3">{v.t}</h3>
                  <p className="muted">{v.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section about__spread">
        <figure className="about__sa" data-reveal="mask">
          <Photo visual={collectionBySlug.peonies.detail} sizes="(min-width: 900px) 30vw, 60vw" ratio="3 / 4" />
        </figure>
        <blockquote className="about__quote" data-reveal="rise">
          <p className="h2">
            “The flowers must be the heroes. <span className="voice">Everything else is there to serve them.”</span>
          </p>
          <footer className="label label--muted">— The FLORÉA design principle</footer>
        </blockquote>
        <figure className="about__sb" data-reveal="mask">
          <Photo visual={V.storyB} sizes="(min-width: 900px) 24vw, 50vw" ratio="4 / 5" />
        </figure>
      </section>

      <section className="wrap section-sm about__disclosure">
        <h2 className="h3">A portfolio concept by Nour</h2>
        <p className="muted">
          FLORÉA is an independent website design and development concept. It demonstrates how a real greenhouse or wholesale floriculture business could present its
          collections, seasonality and wholesale services online. All brand information, collections, availability examples and commercial experiences are illustrative.
        </p>
        <div className="about__ctas">
          <ButtonLink to="/collections">Explore the collections</ButtonLink>
          <TextLink to="/credits">Image credits & licensing</TextLink>
        </div>
      </section>
    </div>
  )
}
