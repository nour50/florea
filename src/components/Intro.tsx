import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/site'
import { Monogram, Wordmark } from './Brand'

/* A short, skippable opening — shown once per session, only when the visit
   begins on the homepage. The page is fully rendered beneath it. */

const KEY = 'florea.intro.seen'
let introPending = false
const waiters: (() => void)[] = []

export function shouldPlayIntro(pathname: string) {
  if (pathname !== '/' || prefersReducedMotion()) return false
  try {
    return !sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}

/** Resolves when the intro has finished (immediately if none is playing). */
export function afterIntro(fn: () => void) {
  if (!introPending) fn()
  else waiters.push(fn)
}

function finish() {
  introPending = false
  waiters.splice(0).forEach((f) => f())
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)
  introPending = true

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    const leave = () => setLeaving(true)
    const t1 = window.setTimeout(leave, 1900)
    const skip = () => leave()
    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchstart', skip, { passive: true })
    return () => {
      window.clearTimeout(t1)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchstart', skip)
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    finish()
    const t = window.setTimeout(onDone, 1000)
    return () => window.clearTimeout(t)
  }, [leaving, onDone])

  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-hidden="true" onClick={() => setLeaving(true)}>
      <div className="intro__stage" aria-hidden="true">
        <Monogram className="intro__mono" />
        <div className="intro__mask">
          <Wordmark className="intro__word" />
        </div>
        <p className="intro__line label">The Art of Cultivation</p>
      </div>
    </div>
  )
}
