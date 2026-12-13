import { useRef, useState } from 'react'
import { Monogram } from '../components/Brand'
import { Crumbs } from '../components/PageHead'
import { Photo } from '../components/Photo'
import { ButtonLink, TextLink, Words } from '../components/ui'
import { collectionBySlug } from '../data/collections'
import { useMeta } from '../lib/hooks'
import '../styles/inquiry.css'

const INTERESTS = ['Becoming a wholesale partner', 'Seasonal or event planning', 'Recurring supply programme', 'Potted plant programme', 'General question']

interface F {
  name: string
  business: string
  email: string
  interest: string
  message: string
}
const EMPTY: F = { name: '', business: '', email: '', interest: '', message: '' }

export default function Partner() {
  useMeta({
    title: 'Become a Partner',
    description: 'Partnership enquiries — a demonstration contact experience for a commercial flower grower. Nothing is transmitted.',
    path: '/partner',
  })
  const [f, setF] = useState<F>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof F, string>>>({})
  const [sent, setSent] = useState(false)
  const headRef = useRef<HTMLHeadingElement>(null)
  const firstError = useRef<HTMLDivElement>(null)

  const set = (k: keyof F, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: typeof errors = {}
    if (f.name.trim().length < 2) er.name = 'Please enter your name.'
    if (f.business.trim().length < 2) er.business = 'Please enter your business name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = 'Please enter a valid business email.'
    if (!f.interest) er.interest = 'Please choose a topic.'
    if (f.message.trim().length < 10) er.message = 'Please write a short message (at least 10 characters).'
    setErrors(er)
    if (Object.keys(er).length) {
      const k = Object.keys(er)[0]
      requestAnimationFrame(() => document.getElementById(`p-${k}`)?.focus())
      return
    }
    setSent(true)
    setF(EMPTY) // nothing is kept
    requestAnimationFrame(() => headRef.current?.focus())
  }

  const err = (k: keyof F) =>
    errors[k] ? (
      <p id={`p-${k}-error`} className="field__error">
        {errors[k]}
      </p>
    ) : null
  const a11y = (k: keyof F) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `p-${k}-error` : undefined })

  return (
    <div className="partner">
      <div className="partner__media" aria-hidden="true">
        <Photo visual={collectionBySlug.ranunculus.visual} priority sizes="(min-width: 900px) 45vw, 100vw" decorative />
      </div>
      <div className="partner__content">
        <Crumbs items={[{ to: '/', label: 'Home' }, { to: '/wholesale', label: 'Wholesale' }, { label: 'Partnership' }]} />
        {sent ? (
          <div className="partner__done">
            <Monogram className="inq__done-mono" />
            <h1 ref={headRef} tabIndex={-1} className="display">
              Thank you. <span className="voice">Let’s talk flowers.</span>
            </h1>
            <p className="lede">This is a portfolio demonstration: your message was not sent or stored, and the form has been cleared.</p>
            <div className="partner__ctas">
              <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
                <span className="btn__label">Write another message</span>
              </button>
              <TextLink to="/atlas">Explore the Atlas</TextLink>
            </div>
          </div>
        ) : (
          <>
            <p className="label label--muted">Partnership enquiries</p>
            <Words as="h1" className="display partner__title" text={'Let’s grow something\n*beautiful,* together.'} />
            <p className="lede">
              For florists, distributors, retailers, garden centres and hospitality groups looking for a long-term growing partner. For variety-level sourcing, use the{' '}
              <a className="ulink" href="#inq-link">
                wholesale inquiry
              </a>
              .
            </p>
            <p className="inq__demo" role="note">
              <span className="inq__demo-tag label">Portfolio demonstration</span>
              Nothing you enter is sent or stored. No real contact details exist for this fictional brand.
            </p>
            <form className="partner__form" noValidate onSubmit={submit}>
              <div className="inq__two">
                <div className={`field ${errors.name ? 'has-error' : ''}`} ref={firstError}>
                  <label htmlFor="p-name" className="field__label">
                    Full name
                  </label>
                  <input id="p-name" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} {...a11y('name')} />
                  {err('name')}
                </div>
                <div className={`field ${errors.business ? 'has-error' : ''}`}>
                  <label htmlFor="p-business" className="field__label">
                    Business name
                  </label>
                  <input id="p-business" autoComplete="organization" value={f.business} onChange={(e) => set('business', e.target.value)} {...a11y('business')} />
                  {err('business')}
                </div>
                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="p-email" className="field__label">
                    Business email
                  </label>
                  <input id="p-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} {...a11y('email')} />
                  {err('email')}
                </div>
                <div className={`field ${errors.interest ? 'has-error' : ''}`}>
                  <label htmlFor="p-interest" className="field__label">
                    Topic
                  </label>
                  <select id="p-interest" value={f.interest} onChange={(e) => set('interest', e.target.value)} {...a11y('interest')}>
                    <option value="">Choose a topic</option>
                    {INTERESTS.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                  {err('interest')}
                </div>
              </div>
              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="p-message" className="field__label">
                  Message
                </label>
                <textarea id="p-message" value={f.message} onChange={(e) => set('message', e.target.value)} maxLength={1500} {...a11y('message')} />
                {err('message')}
              </div>
              <div className="partner__ctas">
                <button type="submit" className="btn btn--solid">
                  <span className="btn__label">Send demo message</span>
                </button>
                <span id="inq-link">
                  <ButtonLink to="/inquiry" variant="ghost">
                    Wholesale inquiry instead
                  </ButtonLink>
                </span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
