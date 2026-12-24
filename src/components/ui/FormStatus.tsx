import { CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react'
import type { SubmitResult } from '@/lib/forms'

interface Props {
  status: 'idle' | 'sending' | 'done' | 'error'
  result: SubmitResult | null
  doneText?: string
}

export default function FormStatus({ status, result, doneText = 'Thank you! We got your message.' }: Props) {
  if (status === 'idle') return null
  if (status === 'sending')
    return (
      <p className="mt-4 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400" role="status">
        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
      </p>
    )
  if (status === 'error')
    return (
      <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent/10 p-3 text-sm text-accent" role="alert">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        Something went wrong. Please try again, or email us directly at hascodersadmin@gmail.com.
      </p>
    )
  return (
    <p className="mt-4 flex items-start gap-2 rounded-xl bg-primary/10 p-3 text-sm text-primary dark:text-primary-light" role="status">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
      {result?.via === 'mailto'
        ? 'Your email app should now open with everything filled in — just press Send to finish.'
        : doneText}
    </p>
  )
}
