import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'
import { InquiryDrawer, Toast } from './InquiryDrawer'
import { Intro, shouldPlayIntro } from './Intro'
import { Monogram } from './Brand'

function PageFallback() {
  return (
    <div className="page-loading" role="status" aria-label="Loading page">
      <Monogram className="page-loading__mono" />
    </div>
  )
}

export function Layout() {
  const loc = useLocation()
  const [intro, setIntro] = useState(() => shouldPlayIntro(loc.pathname))
  const first = useRef(true)
  const mainRef = useRef<HTMLElement>(null)

  // Move focus to main content on navigation (not on first load) for screen-reader users
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!loc.hash) mainRef.current?.focus({ preventScroll: true })
  }, [loc.pathname, loc.hash])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<PageFallback />}>
          <div className="page" key={loc.pathname}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <InquiryDrawer />
      <Toast />
      <ScrollRestoration />
    </>
  )
}
