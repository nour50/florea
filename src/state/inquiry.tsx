import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react'
import type { InquiryItem } from '../data/types'
import { varietyBySlug } from '../data/varieties'

/* Inquiry selection state.
   Only non-personal data (variety slug, quantity, packaging) is persisted to
   localStorage. Contact details entered in the form never leave component
   state. */

const KEY = 'florea.inquiry.v1'
export const MIN_QTY = 1
export const MAX_QTY = 500

type Action =
  | { type: 'add'; slug: string; qty: number; packaging?: string }
  | { type: 'update'; slug: string; qty?: number; packaging?: string }
  | { type: 'remove'; slug: string }
  | { type: 'clear' }

const clamp = (n: number) => Math.max(MIN_QTY, Math.min(MAX_QTY, Math.round(n) || MIN_QTY))

function reducer(state: InquiryItem[], a: Action): InquiryItem[] {
  switch (a.type) {
    case 'add': {
      const v = varietyBySlug[a.slug]
      if (!v) return state
      const existing = state.find((i) => i.slug === a.slug)
      if (existing) {
        return state.map((i) => (i.slug === a.slug ? { ...i, qty: clamp(i.qty + a.qty), packaging: a.packaging ?? i.packaging } : i))
      }
      return [...state, { slug: a.slug, qty: clamp(a.qty), packaging: a.packaging ?? v.packaging[0] }]
    }
    case 'update':
      return state.map((i) =>
        i.slug === a.slug ? { ...i, qty: a.qty !== undefined ? clamp(a.qty) : i.qty, packaging: a.packaging ?? i.packaging } : i,
      )
    case 'remove':
      return state.filter((i) => i.slug !== a.slug)
    case 'clear':
      return []
  }
}

function load(): InquiryItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as InquiryItem[]
    return Array.isArray(parsed)
      ? parsed
          .filter((i) => i && typeof i.slug === 'string' && varietyBySlug[i.slug])
          .map((i) => ({ slug: i.slug, qty: clamp(Number(i.qty)), packaging: String(i.packaging ?? varietyBySlug[i.slug].packaging[0]) }))
      : []
  } catch {
    return []
  }
}

interface Notice {
  id: number
  text: string
}

interface Ctx {
  items: InquiryItem[]
  count: number
  add: (slug: string, qty?: number, packaging?: string) => void
  update: (slug: string, patch: { qty?: number; packaging?: string }) => void
  remove: (slug: string) => void
  clear: () => void
  has: (slug: string) => boolean
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  notice: Notice | null
  dismissNotice: () => void
}

const InquiryContext = createContext<Ctx | null>(null)

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)
  const timer = useRef<number>(0)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable (private mode) — selections stay in memory */
    }
  }, [items])

  // Keep tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        dispatch({ type: 'clear' })
        load().forEach((i) => dispatch({ type: 'add', slug: i.slug, qty: i.qty, packaging: i.packaging }))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const say = useCallback((text: string) => {
    window.clearTimeout(timer.current)
    setNotice({ id: Date.now(), text })
    timer.current = window.setTimeout(() => setNotice(null), 4200)
  }, [])

  const add = useCallback(
    (slug: string, qty = 1, packaging?: string) => {
      dispatch({ type: 'add', slug, qty, packaging })
      const v = varietyBySlug[slug]
      if (v) say(`${v.name} ${v.common} added to your inquiry`)
    },
    [say],
  )

  const value = useMemo<Ctx>(
    () => ({
      items,
      count: items.length,
      add,
      update: (slug, patch) => dispatch({ type: 'update', slug, ...patch }),
      remove: (slug) => {
        const v = varietyBySlug[slug]
        dispatch({ type: 'remove', slug })
        if (v) say(`${v.name} ${v.common} removed from your inquiry`)
      },
      clear: () => dispatch({ type: 'clear' }),
      has: (slug) => items.some((i) => i.slug === slug),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      notice,
      dismissNotice: () => setNotice(null),
    }),
    [items, add, drawerOpen, notice, say],
  )

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}

export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used inside InquiryProvider')
  return ctx
}

export const unitFor = (slug: string) => (varietyBySlug[slug]?.form === 'potted' ? 'trays' : 'bunches')
