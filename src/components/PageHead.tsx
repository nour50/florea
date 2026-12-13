import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../lib/hooks'
import { Words } from './ui'

export function Crumbs({ items }: { items: { to?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="page-head__crumb label" role="list">
        {items.map((it, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li aria-hidden="true">
                <span aria-hidden="true">/</span>
              </li>
            )}
            <li>{it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}</li>
          </Fragment>
        ))}
      </ol>
    </nav>
  )
}

export function PageHead({
  crumbs,
  kicker,
  title,
  children,
  className = '',
  titleClass = 'display',
}: {
  crumbs?: { to?: string; label: string }[]
  kicker?: ReactNode
  title: string
  children?: ReactNode
  className?: string
  titleClass?: string
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <header ref={ref} className={`page-head wrap ${className}`}>
      {crumbs && <Crumbs items={crumbs} />}
      {kicker && (
        <p className="label label--muted page-head__kicker" data-reveal="rise">
          {kicker}
        </p>
      )}
      <Words as="h1" className={`${titleClass} page-head__title`} text={title} />
      {children && (
        <div className="page-head__body" data-reveal="rise" style={{ ['--delay' as string]: '250ms' }}>
          {children}
        </div>
      )}
    </header>
  )
}
