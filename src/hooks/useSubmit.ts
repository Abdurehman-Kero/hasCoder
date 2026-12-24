import { useState, type FormEvent } from 'react'
import { isSpam, readForm, submitForm, type SubmitResult } from '@/lib/forms'

type Status = 'idle' | 'sending' | 'done' | 'error'

/**
 * Shared submit handler for every form on the site.
 * `subject` may be a string or a function of the collected fields.
 */
export function useSubmit(formName: string, subject: string | ((f: Record<string, string | string[]>) => string)) {
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<SubmitResult | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (isSpam(form)) {
      setStatus('done') // silently pretend success to bots
      return
    }
    const fields = readForm(form)
    setStatus('sending')
    try {
      const res = await submitForm({
        form: formName,
        subject: typeof subject === 'function' ? subject(fields) : subject,
        fields,
      })
      setResult(res)
      setStatus('done')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return { status, result, onSubmit, reset: () => setStatus('idle') }
}
