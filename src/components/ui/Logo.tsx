import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

/** The bracket-and-zigzag mark from the HAS Coders logo (crisp SVG, transparent). */
export function LogoMark({ className = '' }: { className?: string }) {
  return <img src="/logo-mark.svg" alt="" aria-hidden="true" className={cn('w-auto object-contain', className)} />
}

interface Props {
  /** `true` once the navbar has a light "glass" background */
  solid?: boolean
  className?: string
  /** footer variant: always light text */
  onDark?: boolean
  to?: string
}

/**
 * Wordmark follows the ETKNOCS lock-up: three-colour name (Ethiopian green · gold · red),
 * a hairline, then a two-line descriptor.
 */
export default function Logo({ solid = false, onDark = false, className = '', to = '/' }: Props) {
  const light = onDark || !solid
  return (
    <Link to={to} aria-label="HAS Coders — home" className={cn('group flex shrink-0 items-center gap-2 py-0.5 sm:gap-2.5', className)}>
      <div className="flex h-10 shrink-0 items-center justify-center sm:h-11">
        <LogoMark className={cn('h-10 transition-all duration-300 group-hover:scale-105 sm:h-11', light && 'drop-shadow')} />
      </div>
      <div className="flex max-h-[38px] flex-col justify-center text-left leading-none select-none">
        <div className="flex items-center font-heading text-[13px] font-extrabold tracking-[0.18em] uppercase sm:text-[15px] sm:tracking-[0.2em]">
          <span className={light ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]' : 'text-primary dark:text-primary-light'}>HAS</span>
          <span className={cn('text-secondary', light && 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]')}>COD</span>
          <span className={cn('text-[#E53935]', light && 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]')}>ERS</span>
        </div>
        <div className={cn('my-0.5 w-[96%] border-t', light ? 'border-white/50' : 'border-neutral-400 dark:border-neutral-600')} />
        <div
          className={cn(
            'text-[6.5px] leading-[1.1] font-semibold sm:text-[7.6px]',
            light ? 'text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]' : 'text-neutral-700 dark:text-neutral-300',
          )}
        >
          <div>Student-led Python</div>
          <div>&amp; Algorithms Bootcamp</div>
        </div>
      </div>
    </Link>
  )
}
