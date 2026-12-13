import { PageHead } from '../components/PageHead'
import { useMeta } from '../lib/hooks'
import '../styles/pages.css'

export default function Privacy() {
  useMeta({ title: 'Privacy', description: 'How this portfolio concept handles data: no tracking, no transmission, and only non-personal selections stored on your device.', path: '/privacy' })
  return (
    <div className="legal">
      <PageHead crumbs={[{ to: '/', label: 'Home' }, { label: 'Privacy' }]} kicker="Plain-language privacy" title={'Privacy, *simply.*'}>
        <p className="lede">FLORÉA is a fictional portfolio concept. It is designed to collect nothing about you.</p>
      </PageHead>
      <div className="wrap legal__body prose">
        <h2 className="h3">What is stored on your device</h2>
        <p>
          When you add flowers to an inquiry list, the variety, quantity and packaging you chose are saved in your browser’s local storage so your selection survives
          navigation and reloads. This contains no personal information. Non-personal answers in the inquiry form — business type, period, region and delivery rhythm —
          are kept in session storage until you close the tab or reset the form.
        </p>
        <h2 className="h3">What is never stored or sent</h2>
        <p>
          Names, business names, email addresses, phone numbers and messages typed into the inquiry or partnership forms exist only in the page’s memory while you use
          it. They are never written to storage, never transmitted to any server, and are cleared when the demonstration completes.
        </p>
        <h2 className="h3">Analytics, cookies & third parties</h2>
        <p>This site uses no analytics, no advertising, no cookies and no third-party trackers. Fonts and images are served from the same origin as the site.</p>
        <h2 className="h3">Clearing your data</h2>
        <p>
          Remove items from your inquiry list at any time, use “Reset form”, or clear this site’s data in your browser settings. Hosting is provided by GitHub Pages, which
          may keep standard server logs under its own policies.
        </p>
        <h2 className="h3">For a real deployment</h2>
        <p>
          A live grower’s website would connect the inquiry form to a secure backend and publish a full privacy policy describing how inquiries are processed, retained
          and protected.
        </p>
      </div>
    </div>
  )
}
