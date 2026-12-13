import { Photo } from '../components/Photo'
import { ButtonLink, TextLink } from '../components/ui'
import { V } from '../data/content'
import { useMeta } from '../lib/hooks'
import '../styles/pages.css'

export default function NotFound() {
  useMeta({ title: 'Page not found', description: 'This page has not bloomed.', path: '/404' })
  return (
    <section className="nf">
      <div className="wrap nf__grid">
        <div className="nf__text">
          <p className="label label--muted">Error 404</p>
          <h1 className="mega nf__title">
            Not yet <span className="voice">in bloom.</span>
          </h1>
          <p className="lede">The page you were looking for has not grown here — or it may have been moved to another bed.</p>
          <div className="nf__ctas">
            <ButtonLink to="/">Return home</ButtonLink>
            <TextLink to="/atlas">Explore the Flower Atlas</TextLink>
          </div>
        </div>
        <div className="nf__media">
          <Photo visual={V.notFound} sizes="(min-width: 900px) 35vw, 70vw" ratio="3 / 4" />
          <p className="caption">
            <span className="botanical">Tulipa, bending toward the light</span>
            <span>Fig. 404</span>
          </p>
        </div>
      </div>
    </section>
  )
}
