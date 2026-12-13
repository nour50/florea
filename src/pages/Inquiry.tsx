import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Monogram } from '../components/Brand'
import { InquiryList } from '../components/InquiryDrawer'
import { Crumbs } from '../components/PageHead'
import { ButtonLink, TextLink } from '../components/ui'
import { collections } from '../data/collections'
import { varietyBySlug } from '../data/varieties'
import { useMeta } from '../lib/hooks'
import { submitInquiry, type InquiryPayload } from '../lib/inquiryService'
import { unitFor, useInquiry } from '../state/inquiry'
import '../styles/inquiry.css'

/* ——— Form model ——— */

const BUSINESS = [
  { value: 'florist', label: 'Florist', hint: 'Studio, shop or floral design practice' },
  { value: 'wholesaler', label: 'Wholesaler', hint: 'Wholesale distribution & resale' },
  { value: 'retailer', label: 'Retailer', hint: 'Supermarket or retail chain' },
  { value: 'garden-centre', label: 'Garden centre', hint: 'Plants & seasonal retail' },
  { value: 'hospitality', label: 'Hospitality business', hint: 'Hotels, restaurants, venues, workplaces' },
  { value: 'other', label: 'Other professional buyer', hint: 'Tell us more' },
]
const SEGMENT_TO_BUSINESS: Record<string, string> = {
  florists: 'florist',
  distributors: 'wholesaler',
  'garden-centres': 'garden-centre',
  retailers: 'retailer',
  hospitality: 'hospitality',
}
const PERIODS = ['As soon as possible', 'Within the next month', 'Next season', 'A specific event or date', 'Ongoing / recurring supply']
const REGIONS = ['United States — Northeast', 'United States — Southeast', 'United States — Midwest', 'United States — West', 'Canada', 'United Kingdom & Ireland', 'European Union', 'Middle East', 'Asia–Pacific', 'Other region']
const TIMEFRAMES = ['Weekly standing order', 'Fortnightly', 'Monthly', 'One-off delivery', 'To be discussed']

interface Form {
  businessType: string
  businessTypeOther: string
  collections: string[]
  period: string
  region: string
  timeframe: string
  logistics: string
  name: string
  business: string
  email: string
  phone: string
  notes: string
  understood: boolean
}

const EMPTY: Form = {
  businessType: '',
  businessTypeOther: '',
  collections: [],
  period: '',
  region: '',
  timeframe: '',
  logistics: '',
  name: '',
  business: '',
  email: '',
  phone: '',
  notes: '',
  understood: false,
}

/* Only non-personal fields are kept for the session, never contact details */
const SESSION_KEY = 'florea.inquiry.form.v1'
const NON_PERSONAL: (keyof Form)[] = ['businessType', 'businessTypeOther', 'collections', 'period', 'region', 'timeframe', 'logistics']

function loadForm(): Form {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return EMPTY
    const saved = JSON.parse(raw) as Partial<Form>
    const out = { ...EMPTY }
    NON_PERSONAL.forEach((k) => {
      if (k in saved) (out as Record<string, unknown>)[k] = saved[k]
    })
    if (!Array.isArray(out.collections)) out.collections = []
    return out
  } catch {
    return EMPTY
  }
}

const STEPS = ['Business', 'Products', 'Delivery', 'Contact', 'Review'] as const
type Errors = Partial<Record<keyof Form | 'items', string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(step: number, f: Form, itemCount: number): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (!f.businessType) e.businessType = 'Please choose the type of business you represent.'
    if (f.businessType === 'other' && f.businessTypeOther.trim().length < 2) e.businessTypeOther = 'Please describe your business.'
  }
  if (step === 1) {
    if (itemCount === 0 && f.collections.length === 0) e.items = 'Add at least one variety, or choose a collection you are interested in.'
    if (!f.period) e.period = 'Please choose when you need flowers.'
  }
  if (step === 2) {
    if (!f.region) e.region = 'Please choose a destination region.'
    if (!f.timeframe) e.timeframe = 'Please choose a preferred delivery rhythm.'
  }
  if (step === 3) {
    if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (f.business.trim().length < 2) e.business = 'Please enter your business name.'
    if (!f.email.trim()) e.email = 'Please enter your business email.'
    else if (!EMAIL.test(f.email.trim())) e.email = 'Please enter a valid email address, for example name@company.com.'
    if (f.phone.trim() && !/^[+()\d\s.-]{6,20}$/.test(f.phone.trim())) e.phone = 'Please use digits, spaces and + ( ) - only.'
  }
  if (step === 4) {
    if (!f.understood) e.understood = 'Please confirm you understand this is a demonstration.'
  }
  return e
}

/* ——— Field helpers ——— */

function Field({ id, label, error, hint, children, optional }: { id: string; label: string; error?: string; hint?: string; children: ReactNode; optional?: boolean }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional && <span className="muted"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

const describe = (id: string, error?: string, hint?: string) => [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined

export default function Inquiry() {
  useMeta({
    title: 'Wholesale Inquiry',
    description: 'Review your selected varieties and complete a multi-step wholesale inquiry. Portfolio demonstration — nothing is transmitted.',
    path: '/inquiry',
  })
  const { items, clear } = useInquiry()
  const [params] = useSearchParams()
  const [form, setForm] = useState<Form>(() => {
    const f = loadForm()
    const pre = SEGMENT_TO_BUSINESS[params.get('type') ?? '']
    return pre && !f.businessType ? { ...f, businessType: pre } : f
  })
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ reference: string; snapshot: InquiryPayload } | null>(null)
  const headRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const lastFocus = useRef('')

  useEffect(() => {
    const keep: Partial<Form> = {}
    NON_PERSONAL.forEach((k) => ((keep as Record<string, unknown>)[k] = form[k]))
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(keep))
    } catch {
      /* ignore */
    }
  }, [form])

  // Move focus to the step heading only when the step (or completion) actually changes
  useEffect(() => {
    const key = `${step}-${done ? 1 : 0}`
    if (lastFocus.current === key) return
    const initial = lastFocus.current === ''
    lastFocus.current = key
    if (!initial) headRef.current?.focus({ preventScroll: false })
  }, [step, done])

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const next = () => {
    const e = validate(step, form, items.length)
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  const back = () => {
    setErrors({})
    setStep((s) => Math.max(0, s - 1))
  }
  const goto = (s: number) => {
    if (s < step) {
      setErrors({})
      setStep(s)
    }
  }

  const payload = (): InquiryPayload => ({
    businessType: form.businessType,
    businessTypeOther: form.businessType === 'other' ? form.businessTypeOther : undefined,
    items: items.map((i) => ({ ...i })),
    collections: form.collections,
    period: form.period,
    region: form.region,
    timeframe: form.timeframe,
    logistics: form.logistics,
    contact: { name: form.name, business: form.business, email: form.email, phone: form.phone || undefined, notes: form.notes || undefined },
  })

  const submit = async () => {
    const e = validate(4, form, items.length)
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setSending(true)
    const snapshot = payload()
    const res = await submitInquiry(snapshot)
    setSending(false)
    setDone({ reference: res.reference, snapshot })
    // Contact details are discarded immediately after the simulated send
    setForm((f) => ({ ...f, name: '', business: '', email: '', phone: '', notes: '', understood: false }))
  }

  const reset = (alsoList: boolean) => {
    setForm(EMPTY)
    setErrors({})
    setStep(0)
    setDone(null)
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      /* ignore */
    }
    if (alsoList) clear()
  }

  const errorList = Object.entries(errors).filter(([, v]) => v) as [string, string][]
  const bLabel = BUSINESS.find((b) => b.value === form.businessType)?.label

  /* ——— Confirmation ——— */
  if (done) {
    const s = done.snapshot
    return (
      <div className="inq inq--done">
        <div className="wrap inq__done">
          <Monogram className="inq__done-mono" />
          <p className="label label--muted">Demonstration complete</p>
          <h1 ref={headRef} tabIndex={-1} className="display">
            Thank you. <span className="voice">Your inquiry is composed.</span>
          </h1>
          <p className="lede">
            In a live deployment, this inquiry would now be sent securely to the grower’s team. In this portfolio concept, <strong>nothing has been transmitted or stored</strong>, and
            the contact details you entered have already been cleared from the page.
          </p>
          <dl className="inq__ref">
            <div>
              <dt className="label label--muted">Demo reference</dt>
              <dd className="numeral">{done.reference}</dd>
            </div>
            <div>
              <dt className="label label--muted">Varieties</dt>
              <dd>{s.items.length}</dd>
            </div>
            <div>
              <dt className="label label--muted">Business</dt>
              <dd>{BUSINESS.find((b) => b.value === s.businessType)?.label}</dd>
            </div>
            <div>
              <dt className="label label--muted">Region</dt>
              <dd>{s.region}</dd>
            </div>
          </dl>
          <div className="inq__done-actions">
            <button type="button" className="btn btn--solid" onClick={() => reset(true)}>
              <span className="btn__label">Start a new inquiry</span>
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => reset(false)}>
              <span className="btn__label">New inquiry, keep my list</span>
            </button>
            <TextLink to="/">Return home</TextLink>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="inq">
      <header className="wrap inq__head">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/wholesale', label: 'Wholesale' }, { label: 'Inquiry' }]} />
        <h1 className="display">
          Wholesale <span className="voice">inquiry</span>
        </h1>
        <p className="inq__demo" role="note">
          <span className="inq__demo-tag label">Portfolio demonstration</span>
          This form is fully functional but sends nothing. Your flower selection is saved on this device; contact details are never stored.
        </p>
      </header>

      <div className="wrap inq__layout">
        <nav className="inq__progress" aria-label="Inquiry progress">
          <ol role="list">
            {STEPS.map((s, i) => (
              <li key={s} className={`${i === step ? 'is-current' : ''} ${i < step ? 'is-done' : ''}`}>
                <button type="button" onClick={() => goto(i)} disabled={i >= step} aria-current={i === step ? 'step' : undefined}>
                  <span className="inq__pn numeral">{i < step ? '✓' : i + 1}</span>
                  <span className="inq__pl">{s}</span>
                  <span className="visually-hidden">{i < step ? ' — completed' : i === step ? ' — current step' : ''}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="inq__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
          </div>
        </nav>

        <form
          className="inq__form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (step === STEPS.length - 1) void submit()
            else next()
          }}
        >
          <p className="label label--muted inq__stepno">
            Step {step + 1} of {STEPS.length}
          </p>

          {errorList.length > 0 && (
            <div ref={summaryRef} className="inq__errors" role="alert" tabIndex={-1}>
              <p className="inq__errors-title">Please review {errorList.length === 1 ? 'one detail' : `${errorList.length} details`}:</p>
              <ul>
                {errorList.map(([k, msg]) => (
                  <li key={k}>
                    <a href={`#f-${k}`}>{msg}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {step === 0 && (
            <fieldset className="inq__step" aria-describedby={errors.businessType ? 'f-businessType-error' : undefined}>
              <legend>
                <h2 ref={headRef} tabIndex={-1} className="h2">
                  What kind of <span className="voice">business</span> are you?
                </h2>
              </legend>
              <div className="inq__cards" id="f-businessType">
                {BUSINESS.map((b) => (
                  <label key={b.value} className={`inq__card ${form.businessType === b.value ? 'is-on' : ''}`}>
                    <input type="radio" name="businessType" value={b.value} checked={form.businessType === b.value} onChange={() => set('businessType', b.value)} />
                    <span className="inq__card-t">{b.label}</span>
                    <span className="inq__card-h small muted">{b.hint}</span>
                  </label>
                ))}
              </div>
              {errors.businessType && (
                <p id="f-businessType-error" className="field__error">
                  {errors.businessType}
                </p>
              )}
              {form.businessType === 'other' && (
                <Field id="f-businessTypeOther" label="Describe your business" error={errors.businessTypeOther}>
                  <input
                    id="f-businessTypeOther"
                    value={form.businessTypeOther}
                    onChange={(e) => set('businessTypeOther', e.target.value)}
                    aria-invalid={!!errors.businessTypeOther}
                    aria-describedby={describe('f-businessTypeOther', errors.businessTypeOther)}
                  />
                </Field>
              )}
            </fieldset>
          )}

          {step === 1 && (
            <div className="inq__step">
              <h2 ref={headRef} tabIndex={-1} className="h2">
                Your <span className="voice">selection</span>
              </h2>
              <div id="f-items" className={`inq__basket ${errors.items ? 'has-error' : ''}`}>
                {items.length ? (
                  <InquiryList />
                ) : (
                  <div className="inq__empty">
                    <p>No varieties selected yet.</p>
                    <p className="small muted">You can add flowers from the Atlas — they will be waiting here — or simply indicate collections below.</p>
                    <div className="inq__empty-actions">
                      <Link to="/atlas" className="textlink">
                        <span className="textlink__label">Browse the Flower Atlas</span>
                      </Link>
                      <Link to="/palette-studio" className="textlink">
                        <span className="textlink__label">Open the Palette Studio</span>
                      </Link>
                    </div>
                  </div>
                )}
                {errors.items && <p className="field__error">{errors.items}</p>}
              </div>

              <fieldset className="inq__group">
                <legend className="field__label">Collection preferences</legend>
                <div className="inq__chips">
                  {collections.map((c) => {
                    const on = form.collections.includes(c.slug)
                    return (
                      <label key={c.slug} className={`fopt ${on ? 'is-on' : ''}`}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => set('collections', on ? form.collections.filter((x) => x !== c.slug) : [...form.collections, c.slug])}
                        />
                        <span className="fopt__label">{c.name}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <Field id="f-period" label="Desired availability period" error={errors.period}>
                <select
                  id="f-period"
                  value={form.period}
                  onChange={(e) => set('period', e.target.value)}
                  aria-invalid={!!errors.period}
                  aria-describedby={describe('f-period', errors.period)}
                >
                  <option value="">Choose a period</option>
                  {PERIODS.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="inq__step">
              <h2 ref={headRef} tabIndex={-1} className="h2">
                Delivery <span className="voice">requirements</span>
              </h2>
              <div className="inq__two">
                <Field id="f-region" label="Destination region" error={errors.region}>
                  <select id="f-region" value={form.region} onChange={(e) => set('region', e.target.value)} aria-invalid={!!errors.region} aria-describedby={describe('f-region', errors.region)}>
                    <option value="">Choose a region</option>
                    {REGIONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
                <Field id="f-timeframe" label="Preferred delivery rhythm" error={errors.timeframe}>
                  <select
                    id="f-timeframe"
                    value={form.timeframe}
                    onChange={(e) => set('timeframe', e.target.value)}
                    aria-invalid={!!errors.timeframe}
                    aria-describedby={describe('f-timeframe', errors.timeframe)}
                  >
                    <option value="">Choose a rhythm</option>
                    {TIMEFRAMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="f-logistics" label="Additional logistics considerations" optional hint="For example: receiving hours, cold-chain requirements, labelling or documentation.">
                <textarea id="f-logistics" value={form.logistics} onChange={(e) => set('logistics', e.target.value)} aria-describedby="f-logistics-hint" maxLength={800} />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="inq__step">
              <h2 ref={headRef} tabIndex={-1} className="h2">
                How can the grower <span className="voice">reach you?</span>
              </h2>
              <p className="small muted inq__privacy">
                These details stay in this page’s memory only. They are not saved to your device, not sent anywhere, and are cleared after the demonstration. See{' '}
                <Link to="/privacy" className="ulink">
                  privacy
                </Link>
                .
              </p>
              <div className="inq__two">
                <Field id="f-name" label="Full name" error={errors.name}>
                  <input id="f-name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={describe('f-name', errors.name)} />
                </Field>
                <Field id="f-business" label="Business name" error={errors.business}>
                  <input
                    id="f-business"
                    autoComplete="organization"
                    value={form.business}
                    onChange={(e) => set('business', e.target.value)}
                    aria-invalid={!!errors.business}
                    aria-describedby={describe('f-business', errors.business)}
                  />
                </Field>
                <Field id="f-email" label="Business email" error={errors.email}>
                  <input
                    id="f-email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={describe('f-email', errors.email)}
                  />
                </Field>
                <Field id="f-phone" label="Phone" optional error={errors.phone}>
                  <input
                    id="f-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={describe('f-phone', errors.phone)}
                  />
                </Field>
              </div>
              <Field id="f-notes" label="Additional requirements" optional>
                <textarea id="f-notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} maxLength={1200} />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="inq__step">
              <h2 ref={headRef} tabIndex={-1} className="h2">
                Review your <span className="voice">inquiry</span>
              </h2>
              <div className="review">
                <ReviewBlock title="Business" onEdit={() => goto(0)}>
                  <p>
                    {bLabel}
                    {form.businessType === 'other' && ` — ${form.businessTypeOther}`}
                  </p>
                </ReviewBlock>
                <ReviewBlock title="Products" onEdit={() => goto(1)}>
                  {items.length > 0 ? (
                    <ul className="review__items" role="list">
                      {items.map((i) => {
                        const v = varietyBySlug[i.slug]
                        return (
                          <li key={i.slug}>
                            <span>
                              {v.name} <span className="muted">{v.common}</span>
                            </span>
                            <span className="muted">
                              {i.qty} {unitFor(i.slug)} · {i.packaging}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="muted">No specific varieties selected.</p>
                  )}
                  {form.collections.length > 0 && <p>Collections: {form.collections.map((c) => collections.find((x) => x.slug === c)?.name).join(', ')}</p>}
                  <p>Period: {form.period}</p>
                </ReviewBlock>
                <ReviewBlock title="Delivery" onEdit={() => goto(2)}>
                  <p>
                    {form.region} · {form.timeframe}
                  </p>
                  {form.logistics && <p className="muted">{form.logistics}</p>}
                </ReviewBlock>
                <ReviewBlock title="Contact" onEdit={() => goto(3)}>
                  <p>
                    {form.name} · {form.business}
                  </p>
                  <p>
                    {form.email}
                    {form.phone && ` · ${form.phone}`}
                  </p>
                  {form.notes && <p className="muted">{form.notes}</p>}
                </ReviewBlock>
              </div>
              <label id="f-understood" className={`inq__confirm ${errors.understood ? 'has-error' : ''}`}>
                <input type="checkbox" checked={form.understood} onChange={(e) => set('understood', e.target.checked)} aria-invalid={!!errors.understood} aria-describedby={errors.understood ? 'f-understood-error' : undefined} />
                <span>I understand this is a portfolio demonstration and that no inquiry will be transmitted.</span>
              </label>
              {errors.understood && (
                <p id="f-understood-error" className="field__error">
                  {errors.understood}
                </p>
              )}
            </div>
          )}

          <div className="inq__nav">
            {step > 0 ? (
              <button type="button" className="textlink inq__back" onClick={back}>
                <span className="textlink__label">Previous</span>
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn--solid" disabled={sending}>
              <span className="btn__label">{step === STEPS.length - 1 ? (sending ? 'Composing…' : 'Submit demo inquiry') : `Continue to ${STEPS[step + 1].toLowerCase()}`}</span>
            </button>
          </div>
          <button type="button" className="inq__reset" onClick={() => reset(false)}>
            Reset form
          </button>
        </form>

        <aside className="inq__aside" aria-label="Selection summary">
          <p className="label label--muted">Your list</p>
          <p className="inq__count">
            <span className="numeral">{items.length}</span> {items.length === 1 ? 'variety' : 'varieties'}
          </p>
          {items.length > 0 ? (
            <ul className="inq__mini" role="list">
              {items.map((i) => (
                <li key={i.slug}>
                  <span className="cal__dot" style={{ background: varietyBySlug[i.slug].swatch }} aria-hidden="true" />
                  {varietyBySlug[i.slug].name}
                  <span className="muted numeral">
                    {i.qty} {unitFor(i.slug)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted">Nothing selected yet.</p>
          )}
          <ButtonLink to="/atlas" variant="ghost" className="btn--small">
            Continue exploring
          </ButtonLink>
        </aside>
      </div>
    </div>
  )
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className="review__block">
      <div className="review__head">
        <h3 className="label label--muted">{title}</h3>
        <button type="button" className="review__edit" onClick={onEdit} aria-label={`Edit ${title.toLowerCase()}`}>
          Edit
        </button>
      </div>
      <div className="review__body">{children}</div>
    </section>
  )
}
