import { site } from '@/config/site'

export type FieldValue = string | string[]

export interface FormPayload {
  /** machine name of the form, e.g. "contact" */
  form: string
  /** email subject used by the mailto fallback */
  subject: string
  fields: Record<string, FieldValue>
}

export interface SubmitResult {
  ok: boolean
  /** "endpoint" = delivered to the configured backend, "mailto" = opened the visitor's email app */
  via: 'endpoint' | 'mailto'
}

const endpoint = (import.meta.env.VITE_FORMS_ENDPOINT as string | undefined)?.trim()

const pretty = (key: string) => key.replace(/[_-]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

/** Reads every named control of a <form>; repeated names (checkbox chips) become arrays. */
export function readForm(form: HTMLFormElement): Record<string, FieldValue> {
  const out: Record<string, FieldValue> = {}
  new FormData(form).forEach((value, key) => {
    if (typeof value !== 'string') return
    const v = value.trim()
    if (!v || key === 'website') return // "website" is the honeypot
    const prev = out[key]
    if (prev === undefined) out[key] = v
    else out[key] = Array.isArray(prev) ? [...prev, v] : [prev, v]
  })
  return out
}

export function isSpam(form: HTMLFormElement): boolean {
  const trap = form.elements.namedItem('website') as HTMLInputElement | null
  return !!trap && trap.value.trim() !== ''
}

/**
 * Sends the form to VITE_FORMS_ENDPOINT when configured; otherwise opens the visitor's
 * email client with the message pre-filled, addressed to the HAS Coders inbox.
 */
export async function submitForm(payload: FormPayload): Promise<SubmitResult> {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form: payload.form, subject: payload.subject, ...payload.fields }),
    })
    if (!res.ok) throw new Error(`Form service responded with ${res.status}`)
    return { ok: true, via: 'endpoint' }
  }

  const body = Object.entries(payload.fields)
    .map(([k, v]) => `${pretty(k)}: ${Array.isArray(v) ? v.join(', ') : v}`)
    .join('\n')
  const href = `mailto:${site.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
    `${body}\n\n— Sent from the HAS Coders website`,
  )}`
  window.location.href = href
  return { ok: true, via: 'mailto' }
}
