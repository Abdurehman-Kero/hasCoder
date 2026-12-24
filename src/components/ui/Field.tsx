import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

const control =
  'w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none dark:border-neutral-700 dark:bg-dark-surface dark:text-white dark:placeholder:text-neutral-500'

interface Wrap {
  label: string
  required?: boolean
  hint?: string
  children: ReactNode
  className?: string
}

export function FieldWrap({ label, required, hint, children, className }: Wrap) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-sm font-semibold text-neutral-700 dark:text-neutral-300">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  )
}

export function Input({ label, required, hint, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & Omit<Wrap, 'children'>) {
  return (
    <FieldWrap label={label} required={required} hint={hint} className={className}>
      <input required={required} className={control} {...rest} />
    </FieldWrap>
  )
}

export function Textarea({ label, required, hint, className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & Omit<Wrap, 'children'>) {
  return (
    <FieldWrap label={label} required={required} hint={hint} className={className}>
      <textarea required={required} rows={4} className={cn(control, 'resize-y')} {...rest} />
    </FieldWrap>
  )
}

export function Select({
  label,
  required,
  hint,
  className,
  options,
  placeholder = 'Select…',
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & Omit<Wrap, 'children'> & { options: string[]; placeholder?: string }) {
  return (
    <FieldWrap label={label} required={required} hint={hint} className={className}>
      <select required={required} defaultValue="" className={control} {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldWrap>
  )
}

/** Multi-select pills, implemented as native checkboxes so FormData picks them up. */
export function ChipGroup({ label, name, options, hint }: { label: string; name: string; options: string[]; hint?: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="checkbox" name={name} value={o} className="peer sr-only" />
            <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-600 transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-secondary hover:border-primary/60 dark:border-neutral-700 dark:bg-dark-surface dark:text-neutral-300">
              {o}
            </span>
          </label>
        ))}
      </div>
      {hint && <p className="mt-1.5 text-xs text-neutral-500">{hint}</p>}
    </fieldset>
  )
}

/** Honeypot: invisible to people, tempting to bots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
