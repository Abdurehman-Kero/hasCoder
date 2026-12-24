import ScrollReveal from './ScrollReveal'
import { cn } from '@/lib/cn'

interface Props {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

/** Gold dash–dot–dash ornament + Outfit headline, exactly as on ETKNOCS. */
export default function SectionHeading({ title, subtitle, centered = true, light = false, className = '' }: Props) {
  return (
    <ScrollReveal className={cn('relative z-20 mb-14 pb-2 md:mb-16', centered && 'text-center', className)}>
      <div className="mb-4 inline-block">
        <div className="flex items-center justify-center gap-3">
          <span className="block h-0.5 w-8 rounded-full bg-secondary" />
          <span className="block h-2 w-2 rounded-full bg-secondary" />
          <span className="block h-0.5 w-8 rounded-full bg-secondary" />
        </div>
      </div>
      <h2
        className={cn(
          'mb-4 font-heading text-3xl font-bold md:text-4xl lg:text-5xl',
          light ? 'text-white' : 'text-neutral-900 dark:text-white',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'max-w-3xl text-lg md:text-xl',
            centered && 'mx-auto',
            light ? 'text-white/80' : 'text-neutral-600 dark:text-neutral-400',
          )}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
