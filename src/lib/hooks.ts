import { useEffect, useLayoutEffect, useRef } from 'react'
import { SITE_NAME, SITE_URL } from './site'

/* ——— Reveal on scroll: one shared IntersectionObserver ——— */

let io: IntersectionObserver | null = null
function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io!.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
  }
  return io
}

/** Observes every [data-reveal] element inside the returned ref. Re-scans when deps change. */
export function useReveal<T extends HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')
    const obs = observer()
    els.forEach((el) => obs.observe(el))
    if (root.hasAttribute('data-reveal') && !root.classList.contains('is-in')) obs.observe(root)
    return () => els.forEach((el) => obs.unobserve(el))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}

/* ——— Document metadata ——— */

interface Meta {
  title: string
  description: string
  path: string
  image?: string
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

export function useMeta({ title, description, path, image }: Meta) {
  useEffect(() => {
    const full = title === SITE_NAME ? `${SITE_NAME} — Beauty, grown with intention.` : `${title} · ${SITE_NAME}`
    document.title = full
    const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/?$/, '/')}`
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image ?? `${SITE_URL}/og-image.jpg`)
    setMeta('name', 'twitter:title', full)
    setMeta('name', 'twitter:description', description)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }, [title, description, path, image])
}

/* ——— Scroll lock (iOS-safe) ——— */

let locks = 0
export function useScrollLock(active: boolean) {
  useLayoutEffect(() => {
    if (!active) return
    locks++
    const y = window.scrollY
    const body = document.body
    if (locks === 1) {
      body.style.position = 'fixed'
      body.style.top = `-${y}px`
      body.style.left = '0'
      body.style.right = '0'
      body.style.overflow = 'hidden'
    }
    return () => {
      locks--
      if (locks === 0) {
        const top = -parseInt(body.style.top || '0', 10)
        body.style.position = ''
        body.style.top = ''
        body.style.left = ''
        body.style.right = ''
        body.style.overflow = ''
        const html = document.documentElement
        const prev = html.style.scrollBehavior
        html.style.scrollBehavior = 'auto'
        window.scrollTo(0, top)
        html.style.scrollBehavior = prev
      }
    }
  }, [active])
}

/* ——— Focus trap for dialogs ——— */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function useFocusTrap<T extends HTMLElement>(active: boolean, onClose: () => void) {
  const ref = useRef<T>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!active) return
    const node = ref.current
    if (!node) return
    const previous = document.activeElement as HTMLElement | null
    const first = node.querySelector<HTMLElement>('[data-autofocus]') ?? node.querySelector<HTMLElement>(FOCUSABLE)
    requestAnimationFrame(() => first?.focus({ preventScroll: true }))

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab') return
      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const a = items[0]
      const z = items[items.length - 1]
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault()
        z.focus()
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault()
        a.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus?.({ preventScroll: true })
    }
  }, [active])

  return ref
}
