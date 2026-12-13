import type { InquiryItem } from '../data/types'

/* Inquiry submission adapter.
   This portfolio build uses `demoTransport`, which transmits nothing and
   stores nothing. For a real client, implement `InquiryTransport` against a
   secure endpoint (e.g. a serverless function with spam protection and a CRM
   or email integration) and pass it to `submitInquiry`. */

export interface InquiryPayload {
  businessType: string
  businessTypeOther?: string
  items: InquiryItem[]
  collections: string[]
  period: string
  region: string
  timeframe: string
  logistics: string
  contact: {
    name: string
    business: string
    email: string
    phone?: string
    notes?: string
  }
}

export interface InquiryResult {
  reference: string
  demo: boolean
}

export type InquiryTransport = (payload: InquiryPayload) => Promise<InquiryResult>

export const demoTransport: InquiryTransport = async () => {
  await new Promise((r) => setTimeout(r, 900))
  const ref = `FL-DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`
  return { reference: ref, demo: true }
}

/* Example of a production transport (not used):
export const httpTransport: InquiryTransport = async (payload) => {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Inquiry could not be sent')
  return { ...(await res.json()), demo: false }
}
*/

export function submitInquiry(payload: InquiryPayload, transport: InquiryTransport = demoTransport) {
  return transport(payload)
}
