import { useLayoutEffect, useRef, useState } from 'react'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { ButtonLink, PortfolioNote, TextLink, Words } from '../components/ui'
import { principles, stages, V } from '../data/content'
import { gsap, MOTION_OK, ScrollTrigger } from '../lib/gsap'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/pages.css'

export default function Cultivation() {
  useMeta({
    title: 'Our Cultivation',
    description: 'From propagation to distribution — an editorial journey through the six stages of commercial greenhouse flower cultivation.',
    path: '/cultivation',
  })
  const [active, setActive] = useState(0)
  const story = useRef<HTMLDivElement>(null)
  const ref = useReveal<HTMLDivElement>()

  useLayoutEffect(() => {
    const el = story.current
    if (!el) return
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('.story__step')
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.story__progress-bar',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 60%', scrub: true } },
        )
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="cult">
      <header className="cult__hero">
        <div className="cult__hero-media">
          <Photo visual={V.greenhouseWide} priority sizes="100vw" />
        </div>
        <div className="wrap cult__hero-text">
          <div className="cult__hero-card">
            <Crumbs items={[{ to: '/', label: 'Home' }, { label: 'Our Cultivation' }]} />
            <Words as="h1" className="display" text={'Behind every beautiful bloom is a *thoughtful* growing process.'} />
            <p className="lede">
              Commercial floriculture is a quiet collaboration between plant and grower. Six stages, each with its own discipline, turn a cutting or bulb into a flower ready
              to travel.
            </p>
          </div>
        </div>
      </header>

      <section ref={story} className="story wrap" aria-label="Stages of cultivation">
        <div className="story__visual" aria-hidden="true">
          <div className="story__frame">
            {stages.map((s, i) => (
              <div key={s.n} className={`story__img ${i === active ? 'is-on' : ''}`}>
                <Photo visual={s.visual} sizes="(min-width: 900px) 45vw, 100vw" decorative />
              </div>
            ))}
            <p className="story__count numeral">
              <span>{stages[active].n}</span> / 06
            </p>
          </div>
          <div className="story__progress">
            <span className="story__progress-bar" />
          </div>
        </div>

        <ol className="story__steps" role="list">
          {stages.map((s, i) => (
            <li key={s.n} className={`story__step ${i === active ? 'is-active' : ''}`}>
              <div className="story__inline">
                <Photo visual={s.visual} ratio="4 / 3" sizes="100vw" />
              </div>
              <p className="story__n numeral">{s.n}</p>
              <h2 className="h1 story__title">{s.title}</h2>
              <p className="story__line voice">{s.line}</p>
              <p className="story__body">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="responsible" className="resp2 section bg-green on-dark" aria-labelledby="resp2-title">
        <div className="wrap resp2__grid">
          <div className="resp2__head">
            <p className="label label--muted">Responsible cultivation · an illustrative philosophy</p>
            <Words id="resp2-title" className="display" text={'Beauty should never come at the expense of *tomorrow.*'} />
          </div>
          <div className="resp2__media" data-reveal="mask">
            <Photo visual={V.sustainB} sizes="(min-width: 900px) 40vw, 100vw" ratio="3 / 4" />
          </div>
          <ol className="resp2__list" role="list">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal="rise">
                <span className="numeral resp2__n">0{i + 1}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
          <PortfolioNote className="resp2__note">
            These principles describe a fictional brand’s design philosophy. FLORÉA makes no claims about environmental outcomes, certifications, savings or verified
            achievements.
          </PortfolioNote>
        </div>
      </section>

      <section className="wrap section cult__cta">
        <p className="label label--muted">From greenhouse to market</p>
        <h2 className="h1">
          Grown for the people who create <span className="voice">with flowers.</span>
        </h2>
        <div className="cult__ctas">
          <ButtonLink to="/wholesale">Wholesale services</ButtonLink>
          <TextLink to="/seasons">See the seasonal calendar</TextLink>
        </div>
      </section>
    </div>
  )
}
