import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BotanicalPlate } from '../components/BotanicalPlate'
import { Monogram } from '../components/Brand'
import { afterIntro } from '../components/Intro'
import { Photo } from '../components/Photo'
import { Arrow, ButtonLink, TextLink, VarietyTile, Words } from '../components/ui'
import { collectionBySlug, collections } from '../data/collections'
import { principles, seasons, segments, stages, V } from '../data/content'
import { articles } from '../data/journal'
import { palettes } from '../data/palettes'
import { currentSeason, varietyBySlug } from '../data/varieties'
import { gsap, MOTION_OK } from '../lib/gsap'
import { useMeta, useReveal } from '../lib/hooks'
import '../styles/home.css'

/* ———————————————————————————— Hero ———————————————————————————— */

function HeroLines() {
  return (
    <>
      <span className="hero__line" aria-hidden="true">
        <span className="hero__mask">
          <span className="hero__word">Beauty,</span>
        </span>{' '}
        <span className="hero__mask">
          <span className="hero__word">grown</span>
        </span>
      </span>
      <span className="hero__line hero__line--2" aria-hidden="true">
        <span className="hero__mask">
          <span className="hero__word">with</span>
        </span>{' '}
        <span className="hero__mask">
          <span className="hero__word voice">intention.</span>
        </span>
      </span>
    </>
  )
}

function Hero() {
  const root = useRef<HTMLElement>(null)
  const season = seasons.find((s) => s.slug === currentSeason())!

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(el)
        gsap.set(q('.hero__frame'), { clipPath: 'inset(100% 0% 0% 0%)' })
        gsap.set(q('.hero__frame .photo > *'), { scale: 1.22 })
        gsap.set(q('.hero__word'), { yPercent: 110 })
        gsap.set(q('.hero__fade'), { autoAlpha: 0, y: 16 })
        gsap.set(q('.hero__small'), { clipPath: 'inset(0% 0% 100% 0%)' })

        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        tl.to(q('.hero__frame'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut' }, 0)
          .to(q('.hero__frame .photo > *'), { scale: 1, duration: 2.8 }, 0.3)
          .to(q('.hero__word'), { yPercent: 0, duration: 1.5, stagger: 0.09 }, 0.55)
          .to(q('.hero__small'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0.9)
          .to(q('.hero__fade'), { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.07 }, 1.2)

        afterIntro(() => tl.play())

        // Slow, controlled parallax — native scroll, no hijacking
        gsap.to(q('.hero__frame .photo'), {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to(q('.hero__small'), {
          yPercent: -38,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__grid wrap">
        <p className="hero__collection label hero__fade">
          <span className="numeral hero__no">N° 03</span>
          <span>
            Collection — <Link to="/collections/ranunculus">Ranunculus</Link>
          </span>
        </p>

        <h1 id="hero-title" className="hero__title" aria-label="Beauty, grown with intention.">
          <HeroLines />
        </h1>

        <figure className="hero__figure">
          <div className="hero__frame petal-crop">
            <Photo visual={V.hero} priority sizes="(min-width: 900px) 46vw, 100vw" />
          </div>
          <figcaption className="hero__caption hero__fade">
            <span className="botanical">Ranunculus asiaticus ‘Blush Silk’</span>
            <span className="label label--muted">Fig. 01</span>
          </figcaption>
        </figure>

        <figure className="hero__small" aria-hidden="true">
          <Photo visual={V.heroSecondary} sizes="20vw" decorative />
        </figure>

        <div className="hero__text">
          <p className="hero__lede hero__fade">Premium flowers, cultivated with care for the professionals who bring beauty into everyday life.</p>
          <div className="hero__actions hero__fade">
            <ButtonLink to="/collections">Explore the Collections</ButtonLink>
            <TextLink to="/partner">Become a Wholesale Partner</TextLink>
          </div>
        </div>

        <p className="hero__season label hero__fade">
          <span className="hero__season-dot" aria-hidden="true" />
          In season now — <Link to={`/seasons?s=${season.slug}`}>{season.name}</Link>
        </p>

        <a href="#manifesto" className="hero__scroll hero__fade" aria-label="Scroll to the manifesto">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span className="label">Scroll</span>
        </a>
      </div>
    </section>
  )
}

/* ———————————————————————————— Manifesto ———————————————————————————— */

function Manifesto() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} id="manifesto" className="manifesto section" aria-labelledby="manifesto-title">
      <div className="wrap manifesto__grid">
        <p className="label label--muted manifesto__kicker" data-reveal="rise">
          <span className="index-num">I.</span> The Manifesto
        </p>
        <Words id="manifesto-title" className="display manifesto__title" text={'There is an art to\ngrowing something *beautiful.*'} />

        <figure className="manifesto__a">
          <div data-reveal="mask" className="manifesto__a-frame">
            <Photo visual={V.manifestoA} sizes="(min-width: 900px) 34vw, 80vw" />
          </div>
          <figcaption className="caption">
            <span className="botanical">Petal, in morning light</span>
            <span>Fig. 02</span>
          </figcaption>
        </figure>

        <figure className="manifesto__b">
          <div data-reveal="mask" className="manifesto__b-frame">
            <Photo visual={V.manifestoB} sizes="(min-width: 900px) 26vw, 60vw" />
          </div>
          <figcaption className="caption">
            <span className="botanical">Under glass</span>
            <span>Fig. 03</span>
          </figcaption>
        </figure>

        <div className="manifesto__body prose" data-reveal="rise">
          <p className="manifesto__first">
            Every stem begins with an intention. From the first stages of cultivation to the moment a flower is ready to travel, thoughtful growing practices shape its color,
            character, and quality.
          </p>
          <p>FLORÉA explores the meeting point between nature’s expressive beauty and the precision of modern greenhouse cultivation.</p>
          <TextLink to="/story">Read our philosophy</TextLink>
        </div>

        <div className="manifesto__drawing" data-reveal="draw" aria-hidden="true">
          <BotanicalPlate motif="leaf" tones={['transparent', '#8fa38a']} bare seed="manifesto-leaf" className="draw-in" />
        </div>
      </div>
    </section>
  )
}

/* ———————————————————————————— Collections ———————————————————————————— */

function CollectionText({ slug, align = 'left' }: { slug: keyof typeof collectionBySlug; align?: 'left' | 'right' }) {
  const c = collectionBySlug[slug]
  const examples = (
    {
      roses: ['porcelain-garden-rose', 'velvet-mulberry-rose', 'antique-caramel-rose'],
      tulips: ['angelique-tulip', 'queen-of-night-tulip', 'white-triumphator-tulip'],
      ranunculus: ['blush-silk-ranunculus', 'bordeaux-ranunculus', 'lustre-ranunculus'],
      peonies: ['sarah-bernhardt-peony', 'coral-charm-peony', 'duchesse-de-nemours-peony'],
      chrysanthemums: ['silk-spider-chrysanthemum', 'amber-disbud-chrysanthemum', 'golden-garden-mum'],
      orchids: ['white-phalaenopsis', 'jade-cymbidium', 'violet-vanda'],
    } as const
  )[slug]
  return (
    <div className={`ctext ctext--${align}`} data-reveal="rise">
      <p className="ctext__num numeral">{c.number}</p>
      <h3 className="h1 ctext__name">{c.name}</h3>
      <p className="botanical ctext__genus">{c.genus}</p>
      <p className="ctext__tag voice">{c.tagline}</p>
      <dl className="ctext__specs">
        <div>
          <dt className="label label--muted">Varieties include</dt>
          <dd>{examples.map((s) => varietyBySlug[s].name).join(', ')}</dd>
        </div>
        <div>
          <dt className="label label--muted">Season</dt>
          <dd>{c.seasonality.split('.')[0]}.</dd>
        </div>
        <div>
          <dt className="label label--muted">For the trade</dt>
          <dd>{c.wholesale.split('.')[0]}.</dd>
        </div>
      </dl>
      <TextLink to={`/collections/${c.slug}`}>Explore {c.name}</TextLink>
    </div>
  )
}

function CollectionsJourney() {
  const ref = useReveal<HTMLElement>()
  const C = collectionBySlug
  return (
    <section ref={ref} className="journey bg-porcelain" aria-labelledby="journey-title">
      <header className="wrap journey__head">
        <p className="label label--muted" data-reveal="rise">
          <span className="index-num">II.</span> The Collections
        </p>
        <Words id="journey-title" className="h1 journey__title" text={'Six flowers,\nsix *characters.*'} />
        <ol className="journey__index" role="list" data-reveal="rise">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link to={`/collections/${c.slug}`}>
                <span className="numeral">{c.number}</span> {c.name}
              </Link>
            </li>
          ))}
        </ol>
      </header>

      {/* 01 — Large editorial feature */}
      <article className="wrap jr jr--feature">
        <Link to="/collections/roses" className="jr__media" data-reveal="mask" tabIndex={-1} aria-hidden="true">
          <Photo visual={C.roses.visual} sizes="(min-width: 900px) 58vw, 100vw" ratio="5 / 4" decorative />
        </Link>
        <CollectionText slug="roses" />
      </article>

      {/* 02 / 03 — Asymmetric pair */}
      <div className="wrap jr jr--pair">
        <article className="jr__pa">
          <Link to="/collections/tulips" className="jr__media" data-reveal="mask" tabIndex={-1} aria-hidden="true">
            <Photo visual={C.tulips.visual} sizes="(min-width: 900px) 38vw, 100vw" ratio="3 / 4" decorative />
          </Link>
          <CollectionText slug="tulips" />
        </article>
        <article className="jr__pb">
          <Link to="/collections/ranunculus" className="jr__media petal-crop--r" data-reveal="mask" tabIndex={-1} aria-hidden="true">
            <Photo visual={C.ranunculus.visual} sizes="(min-width: 900px) 46vw, 100vw" ratio="4 / 3" decorative />
          </Link>
          <CollectionText slug="ranunculus" />
        </article>
      </div>

      {/* 04 — Full-bleed photographic moment */}
      <article className="jr jr--bleed">
        <Link to="/collections/peonies" className="jr__bleed-media" data-reveal="mask" tabIndex={-1} aria-hidden="true">
          <Photo visual={C.peonies.visual} sizes="100vw" decorative />
        </Link>
        <div className="wrap jr__bleed-text">
          <div className="jr__bleed-card">
            <CollectionText slug="peonies" />
          </div>
        </div>
      </article>

      {/* 05 / 06 — Offset duet with a detail inset */}
      <div className="wrap jr jr--duet">
        <article className="jr__da">
          <div className="jr__da-media">
            <Link to="/collections/chrysanthemums" className="jr__media" data-reveal="mask" tabIndex={-1} aria-hidden="true">
              <Photo visual={C.chrysanthemums.visual} sizes="(min-width: 900px) 30vw, 100vw" ratio="1 / 1" decorative />
            </Link>
            <div className="jr__inset" data-reveal="mask" aria-hidden="true">
              <Photo visual={C.chrysanthemums.detail} sizes="14vw" ratio="3 / 4" decorative />
            </div>
          </div>
          <CollectionText slug="chrysanthemums" />
        </article>
        <article className="jr__db">
          <Link to="/collections/orchids" className="jr__media" data-reveal="mask" tabIndex={-1} aria-hidden="true">
            <Photo visual={C.orchids.visual} sizes="(min-width: 900px) 34vw, 100vw" ratio="2 / 3" decorative />
          </Link>
          <CollectionText slug="orchids" align="right" />
        </article>
      </div>

      <div className="wrap journey__foot" data-reveal="rise">
        <ButtonLink to="/collections" variant="ghost">
          View all collections
        </ButtonLink>
      </div>
    </section>
  )
}

/* ———————————————————————————— Atlas gallery ———————————————————————————— */

const GALLERY = [
  'blush-silk-ranunculus',
  'queen-of-night-tulip',
  'sarah-bernhardt-peony',
  'jade-cymbidium',
  'antique-caramel-rose',
  'silk-spider-chrysanthemum',
  'apricot-parrot-tulip',
  'white-phalaenopsis',
]

function AtlasGallery() {
  const ref = useReveal<HTMLElement>()
  const track = useRef<HTMLUListElement>(null)
  const scrollBy = (dir: 1 | -1) => {
    const t = track.current
    if (!t) return
    const item = t.querySelector('li')
    const w = item ? item.getBoundingClientRect().width + 24 : 320
    t.scrollBy({ left: dir * w * 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <section ref={ref} className="gallery section bg-green on-dark" aria-labelledby="gallery-title">
      <div className="wrap gallery__head">
        <div>
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">III.</span> The Flower Atlas
          </p>
          <Words id="gallery-title" className="h2" text={'A living catalogue of\n*thirty* varieties.'} />
        </div>
        <div className="gallery__aside" data-reveal="rise">
          <p className="muted">
            Filter by colour, season, form and commercial use. Every variety has its own page, specifications and an illustrative availability calendar.
          </p>
          <div className="gallery__controls">
            <button type="button" className="gallery__btn" onClick={() => scrollBy(-1)} aria-label="Scroll gallery backward">
              <Arrow className="flip" />
            </button>
            <button type="button" className="gallery__btn" onClick={() => scrollBy(1)} aria-label="Scroll gallery forward">
              <Arrow />
            </button>
          </div>
        </div>
      </div>
      <ul ref={track} className="gallery__track" role="list" tabIndex={0} aria-label="Featured varieties — scroll horizontally">
        {GALLERY.map((s, i) => (
          <li key={s} className={`gallery__item gallery__item--${i % 3}`}>
            <VarietyTile v={varietyBySlug[s]} sizes="(min-width: 900px) 24vw, 70vw" ratio={i % 3 === 1 ? '3 / 4' : '4 / 5'} />
          </li>
        ))}
        <li className="gallery__item gallery__end">
          <Link to="/atlas" className="gallery__end-link">
            <Monogram className="gallery__end-mono" />
            <span className="h3">Open the full Atlas</span>
          </Link>
        </li>
      </ul>
    </section>
  )
}

/* ———————————————————————————— Palette teaser ———————————————————————————— */

function PaletteTeaser() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState(0)
  const p = palettes[active]
  return (
    <section
      ref={ref}
      className="pteaser section"
      style={{ ['--wash' as string]: p.wash, ['--accent' as string]: p.ink }}
      aria-labelledby="pteaser-title"
    >
      <div className="wrap pteaser__grid">
        <div className="pteaser__intro">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">IV.</span> The Palette Studio
          </p>
          <Words id="pteaser-title" className="h2" text={'Source by *colour,*\nthe way designers think.'} />
          <p className="muted pteaser__lede" data-reveal="rise">
            Eight curated palettes, each matched to varieties across the collections. Choose one to see the flowers that belong to it.
          </p>
        </div>

        <ol className="pteaser__list" role="list">
          {palettes.map((pl, i) => (
            <li key={pl.slug}>
              <Link
                to={`/palette-studio?p=${pl.slug}`}
                className={`pteaser__item ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="numeral pteaser__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="pteaser__name">{pl.name}</span>
                <span className="pteaser__sw" aria-hidden="true">
                  {pl.swatches.slice(0, 4).map((s) => (
                    <span key={s.hex} style={{ background: s.hex }} />
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="pteaser__stage" aria-live="polite">
          <div className="pteaser__comp" key={p.slug}>
            {p.varieties.slice(0, 3).map((s, i) => (
              <div key={s} className={`pteaser__img pteaser__img--${i}`}>
                <Photo visual={varietyBySlug[s].visual} sizes="20vw" decorative />
              </div>
            ))}
          </div>
          <p className="pteaser__line voice">{p.line}</p>
          <p className="small muted">
            {p.varieties.length} matching varieties · <Link to={`/palette-studio?p=${p.slug}`} className="ulink">Open {p.name}</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————————————— Seasons teaser ———————————————————————————— */

function SeasonsTeaser() {
  const ref = useReveal<HTMLElement>()
  const now = currentSeason()
  return (
    <section ref={ref} className="steaser section bg-porcelain" aria-labelledby="steaser-title">
      <div className="wrap">
        <div className="steaser__head">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">V.</span> Seasons in Bloom
          </p>
          <Words id="steaser-title" className="display" text={'Every season has its\nown *poetry.*'} />
        </div>
        <ol className="steaser__list" role="list">
          {seasons.map((s, i) => (
            <li key={s.slug} className="steaser__item" data-reveal="rise" style={{ ['--delay' as string]: `${i * 90}ms` }}>
              <Link to={`/seasons?s=${s.slug}`} className="steaser__link">
                <div className="steaser__media">
                  <Photo visual={s.visual} sizes="(min-width: 900px) 24vw, 50vw" ratio={i % 2 ? '3 / 4' : '4 / 5'} decorative />
                </div>
                <p className="steaser__meta label">
                  <span className="numeral">0{i + 1}</span>
                  {s.slug === now && <span className="steaser__now">Now</span>}
                </p>
                <h3 className="h3">{s.name}</h3>
                <p className="small muted">{s.line}</p>
              </Link>
            </li>
          ))}
        </ol>
        <div className="steaser__foot" data-reveal="rise">
          <TextLink to="/seasons">Explore the seasonal calendar</TextLink>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————————————— Cultivation ———————————————————————————— */

function CultivationTeaser() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="cteaser" aria-labelledby="cteaser-title">
      <div className="cteaser__media" data-reveal="mask">
        <Photo visual={V.greenhouseWide} sizes="100vw" />
      </div>
      <div className="wrap cteaser__grid">
        <div className="cteaser__card">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">VI.</span> Our Cultivation
          </p>
          <Words id="cteaser-title" className="h2" text={'Behind every beautiful bloom is a *thoughtful* growing process.'} />
        </div>
        <ol className="cteaser__stages" role="list">
          {stages.map((s, i) => (
            <li key={s.n} data-reveal="rise" style={{ ['--delay' as string]: `${i * 70}ms` }}>
              <span className="numeral cteaser__n">{s.n}</span>
              <span className="cteaser__t">{s.title}</span>
              <span className="cteaser__l voice">{s.line}</span>
            </li>
          ))}
        </ol>
        <div className="cteaser__foot" data-reveal="rise">
          <ButtonLink to="/cultivation">Follow the growing process</ButtonLink>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————————————— Market segments ———————————————————————————— */

function Market() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState(0)
  return (
    <section ref={ref} className="market section" aria-labelledby="market-title">
      <div className="wrap market__grid">
        <div className="market__head">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">VII.</span> From Greenhouse to Market
          </p>
          <Words id="market-title" className="h1" text={'Grown for the people who\ncreate with *flowers.*'} />
        </div>
        <div className="market__frame" aria-hidden="true">
          {segments.map((s, i) => (
            <div key={s.slug} className={`market__img ${i === active ? 'is-on' : ''}`}>
              <Photo visual={s.visual} sizes="34vw" decorative />
            </div>
          ))}
        </div>
        <ol className="market__list" role="list">
          {segments.map((s, i) => (
            <li key={s.slug} data-reveal="rise">
              <Link
                to={`/wholesale#${s.slug}`}
                className={`market__row ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="numeral market__n">0{i + 1}</span>
                <span className="market__body">
                  <span className="h3 market__t">{s.title}</span>
                  <span className="market__s muted">{s.short}</span>
                </span>
                <span className="market__thumb" aria-hidden="true">
                  <Photo visual={s.visual} sizes="30vw" ratio="4 / 3" decorative />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ———————————————————————————— Responsible ———————————————————————————— */

function Responsible() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="resp section bg-green on-dark" aria-labelledby="resp-title">
      <div className="wrap resp__grid">
        <div className="resp__media" data-reveal="mask">
          <Photo visual={V.sustain} sizes="(min-width: 900px) 40vw, 100vw" ratio="4 / 5" />
        </div>
        <div className="resp__text">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num resp__idx">VIII.</span> Responsible Cultivation
          </p>
          <Words id="resp-title" className="h1" text={'Beauty should never come at the expense of *tomorrow.*'} />
          <ul className="resp__list" role="list">
            {principles.slice(0, 3).map((p) => (
              <li key={p.title} data-reveal="rise">
                <h3 className="h4">{p.title}</h3>
                <p className="small">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="portfolio-note" data-reveal="rise">
            Presented as an illustrative design philosophy — no environmental claims, certifications or outcomes are implied.
          </p>
          <div data-reveal="rise">
            <TextLink to="/cultivation#responsible" className="textlink--light">
              Our principles
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ———————————————————————————— Field Notes ———————————————————————————— */

function FieldNotes() {
  const ref = useReveal<HTMLElement>()
  const [lead, ...rest] = articles.slice(0, 3)
  return (
    <section ref={ref} className="notes section" aria-labelledby="notes-title">
      <div className="wrap">
        <div className="notes__head">
          <p className="label label--muted" data-reveal="rise">
            <span className="index-num">IX.</span> The Journal
          </p>
          <Words id="notes-title" className="display" as="h2" text="Field *Notes*" />
          <TextLink to="/journal" className="notes__all">
            All articles
          </TextLink>
        </div>
        <div className="notes__grid">
          <article className="notes__lead" data-reveal="rise">
            <Link to={`/journal/${lead.slug}`} className="notes__link">
              <div className="notes__media">
                <Photo visual={lead.visual} sizes="(min-width: 900px) 55vw, 100vw" ratio="4 / 3" decorative />
              </div>
              <p className="label label--muted notes__meta">
                {lead.category} · {lead.minutes} min read
              </p>
              <h3 className="h2 notes__title">{lead.title}</h3>
              <p className="muted notes__dek">{lead.dek}</p>
            </Link>
          </article>
          <div className="notes__side">
            {rest.map((a, i) => (
              <article key={a.slug} className="notes__item" data-reveal="rise" style={{ ['--delay' as string]: `${i * 120}ms` }}>
                <Link to={`/journal/${a.slug}`} className="notes__link notes__link--row">
                  <div className="notes__media">
                    <Photo visual={a.visual} sizes="20vw" ratio="3 / 4" decorative />
                  </div>
                  <div>
                    <p className="label label--muted notes__meta">
                      {a.category} · {a.minutes} min read
                    </p>
                    <h3 className="h3 notes__title">{a.title}</h3>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useMeta({
    title: 'FLORÉA',
    description:
      'FLORÉA — a portfolio concept for a premium commercial flower grower. Explore illustrative collections, the Flower Atlas, the Palette Studio, a seasonal calendar and a wholesale inquiry experience.',
    path: '/',
  })
  return (
    <>
      <Hero />
      <Manifesto />
      <CollectionsJourney />
      <AtlasGallery />
      <PaletteTeaser />
      <SeasonsTeaser />
      <CultivationTeaser />
      <Market />
      <Responsible />
      <FieldNotes />
    </>
  )
}
