import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'

export const control =
  'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none disabled:opacity-60 dark:border-neutral-700 dark:bg-dark-surface dark:text-white'

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-sm font-semibold text-neutral-700 dark:text-neutral-300">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  )
}

export function TextInput({ label, hint, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input className={control} {...rest} />
    </Field>
  )
}

export function TextArea({ label, hint, className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea rows={3} className={cn(control, 'resize-y')} {...rest} />
    </Field>
  )
}

export function SelectInput({
  label,
  hint,
  className,
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; children: ReactNode }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <select className={control} {...rest}>
        {children}
      </select>
    </Field>
  )
}

export function Checkbox({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#e8650a]" />
      <span>
        <span className="block text-sm font-semibold text-neutral-800 dark:text-neutral-200">{label}</span>
        {hint && <span className="block text-xs text-neutral-500">{hint}</span>}
      </span>
    </label>
  )
}

type Tone = 'primary' | 'ghost' | 'danger'
export function Btn({
  tone = 'primary',
  loading,
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; loading?: boolean }) {
  return (
    <button
      {...rest}
      disabled={rest.disabled || loading}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
        tone === 'primary' && 'bg-primary text-white shadow hover:bg-primary-light',
        tone === 'ghost' && 'border border-neutral-300 text-neutral-700 hover:border-primary hover:text-primary dark:border-neutral-700 dark:text-neutral-200',
        tone === 'danger' && 'border border-accent/40 text-accent hover:bg-accent hover:text-white',
        className,
      )}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}

export function Notice({ kind, children }: { kind: 'error' | 'success' | 'info'; children: ReactNode }) {
  const Icon = kind === 'success' ? CheckCircle2 : AlertCircle
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2 rounded-xl border px-4 py-3 text-sm',
        kind === 'error' && 'border-accent/30 bg-accent/5 text-accent',
        kind === 'success' && 'border-primary/30 bg-primary/5 text-primary dark:text-primary-light',
        kind === 'info' && 'border-secondary/40 bg-secondary/10 text-neutral-800 dark:text-neutral-200',
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function PublishedBadge({ published, onToggle, busy }: { published: boolean; onToggle: () => void; busy?: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={busy}
      title={published ? 'Visible to everyone — click to hide' : 'Hidden — click to publish'}
      className={cn(
        'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition disabled:opacity-60',
        published ? 'bg-primary/10 text-primary hover:bg-primary/20 dark:text-primary-light' : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-300',
      )}
    >
      {published ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
      {published ? 'Public' : 'Hidden'}
    </button>
  )
}

export function Card({ title, action, children }: { title?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-dark-card">
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="font-heading text-lg font-semibold text-navy dark:text-white">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

export const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong')
