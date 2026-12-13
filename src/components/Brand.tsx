/* The FLORÉA identity: a lowercase Bodoni wordmark whose acute accent is
   replaced by a single falling petal, and a monogram of a bud unfolding. */

export function Petal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 16" aria-hidden="true" focusable="false">
      <path d="M2 15.5 C0.4 10 2.6 3.6 8.6 0.6 C9.6 6.4 7.4 12.6 2 15.5Z" fill="currentColor" />
    </svg>
  )
}

export function Wordmark({ className = '', as: Tag = 'span' }: { className?: string; as?: 'span' | 'p' }) {
  return (
    <Tag className={`wordmark ${className}`} aria-label="Floréa" role="img">
      <span aria-hidden="true">
        flor
        <span className="wordmark__e">
          e
          <Petal className="wordmark__accent" />
        </span>
        a<span className="wordmark__dot">.</span>
      </span>
    </Tag>
  )
}

export function Monogram({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg
      className={`monogram ${className}`}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="monogram__lines">
        <path d="M32 54 C18 44 16 24 30 10" transform="rotate(-30 32 54)" />
        <path d="M32 54 C46 44 48 24 34 10" transform="rotate(30 32 54)" />
        <path d="M32 54 C21 45 20 25 32 12 C44 25 43 45 32 54Z" transform="rotate(-12 32 54)" />
        <path d="M32 54 L32 61" />
      </g>
      <path d="M32 54 C24 46 23 30 32 19 C41 30 40 46 32 54Z" fill="currentColor" className="monogram__core" />
    </svg>
  )
}
