import ScrollReveal from './ScrollReveal'
import { cn } from '@/lib/cn'

interface Props {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

/** Orange dash–dot–dash ornament + navy headline. */
export default function SectionHeading({ title, subtitle, centered = true, light = false, className = '' }: Props) {
  return (
    <ScrollReveal className={cn('relative z-20 mb-12 pb-2 md:mb-14', centered && 'text-center', className)}>
      <div className="mb-4 inline-block">
        <div className="flex items-center justify-center gap-2">
<span className="block h-px w-10 bg-secondary/70" />
          <span className="block h-2.5 w-0.5 bg-secondary" />
          <span className="block h-2.5 w-0.5 bg-secondary" />
          <span className="block h-px w-10 bg-secondary/70" />
        </div>
      </div>
      <h2
        className={cn(
          'mb-4 font-heading text-3xl font-bold md:text-4xl',
          light ? 'text-white' : 'text-navy dark:text-white',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'max-w-2xl text-base md:text-lg',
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
