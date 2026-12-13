import { PageHead } from '../components/PageHead'
import { useMeta } from '../lib/hooks'
import { photos } from '../lib/site'
import '../styles/pages.css'

export default function Credits() {
  useMeta({ title: 'Image Credits', description: 'Photography sources, licences and notes on illustrative imagery used in the FLORÉA portfolio concept.', path: '/credits' })
  const list = Object.entries(photos).sort(([a], [b]) => a.localeCompare(b))
  return (
    <div className="legal">
      <PageHead crumbs={[{ to: '/', label: 'Home' }, { label: 'Image credits' }]} kicker="Sources & licensing" title={'Image *credits*'}>
        <p className="lede">
          Photographs come from Wikimedia Commons under free licences (public domain, CC0, CC BY and CC BY-SA) and are used illustratively. They do not depict FLORÉA
          facilities, products or people, because FLORÉA does not exist. Images were resized and converted to WebP; no other changes were made. Where no photograph is
          listed, the slot shows an original botanical illustration generated in code for this project.
        </p>
      </PageHead>
      <div className="wrap legal__body">
        {list.length === 0 ? (
          <p className="muted">All imagery in this build is original generated botanical illustration.</p>
        ) : (
          <div className="credits" role="region" aria-label="Image credits table" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Use</th>
                  <th scope="col">Photographer / source</th>
                  <th scope="col">Licence</th>
                </tr>
              </thead>
              <tbody>
                {list.map(([key, p]) => (
                  <tr key={key}>
                    <td>{p.use}</td>
                    <td>
                      <a href={p.source} className="ulink" rel="noopener noreferrer" target="_blank">
                        {p.credit}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </td>
                    <td>
                      {p.licenseUrl ? (
                        <a href={p.licenseUrl} className="ulink" rel="noopener noreferrer license" target="_blank">
                          {p.license}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        p.license
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <h2 className="h3 legal__h">Typefaces</h2>
        <p>
          Bodoni Moda (The Bodoni Moda Project Authors) and Hanken Grotesk (The Hanken Grotesk Project Authors), both self-hosted and licensed under the SIL Open Font
          License 1.1.
        </p>
        <h2 className="h3 legal__h">Brand marks</h2>
        <p>The floréa. wordmark, petal monogram and botanical plates were drawn for this portfolio concept.</p>
      </div>
    </div>
  )
}
