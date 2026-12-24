import { Link } from 'react-router-dom'
import type { ReactNode, MouseEventHandler } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'outlineLight'
type Size = 'sm' | 'md' | 'lg'

interface Props {
  children: ReactNode
  variant?: Variant
  size?: Size
  /** internal route */
  to?: string
  /** external / mailto / tel link */
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

const base =
  'inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:font-semibold'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white shadow-lg hover:bg-primary-light focus-visible:ring-primary',
  secondary: 'bg-secondary text-neutral-900 shadow-lg hover:bg-secondary-light focus-visible:ring-secondary',
  outline:
    'border-2 border-primary text-primary hover:bg-primary hover:text-white focus-visible:ring-primary dark:border-primary-light dark:text-primary-light dark:hover:bg-primary-light dark:hover:text-white',
  outlineLight:
    'border-2 border-white/80 text-white shadow-md hover:bg-white hover:text-primary focus-visible:ring-white',
  ghost: 'text-primary hover:bg-primary/10 focus-visible:ring-primary dark:text-primary-light',
}

const sizes: Record<Size, string> = {
  sm: 'gap-1.5 px-3 py-1 text-xs sm:text-sm',
  md: 'gap-2 px-4 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm md:text-base',
  lg: 'gap-2.5 px-4 py-2 text-sm sm:px-6 sm:py-2.5 sm:text-base md:text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: Props) {
  const cls = cn(
    base,
    variants[variant],
    sizes[size],
    disabled ? 'pointer-events-none cursor-not-allowed opacity-50 grayscale' : 'cursor-pointer hover:-translate-y-0.5 hover:shadow-xl',
    className,
  )

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/i.test(href)
    return (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  )
}
