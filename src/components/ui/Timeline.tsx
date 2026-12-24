import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export interface TimelineItem {
  phase: string
  title: string
  text: string
  state?: 'done' | 'current' | 'upcoming'
}

/** Vertical journey timeline (alternating on desktop), styled like the ETKNOCS "Our Journey & Goals". */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="absolute top-2 bottom-2 left-[11px] w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent md:left-1/2 md:-translate-x-1/2" />
      <ul className="space-y-8 md:space-y-12">
        {items.map((it, i) => {
          const left = i % 2 === 0
          return (
            <li key={it.title} className="relative pl-10 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
              <span
                className={cn(
                  'absolute top-6 left-1 h-[22px] w-[22px] rounded-full border-4 border-white md:left-1/2 md:-translate-x-1/2 dark:border-dark-bg',
                  it.state === 'upcoming' ? 'bg-neutral-300 dark:bg-neutral-600' : 'bg-secondary',
                  it.state === 'current' && 'ring-4 ring-secondary/30',
                )}
              />
              <motion.div
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className={cn(
                  'rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg md:p-6 dark:border-neutral-800 dark:bg-dark-card',
                  left ? 'md:col-start-1 md:text-right' : 'md:col-start-2',
                )}
              >
                <span
                  className={cn(
                    'mb-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide',
                    it.state === 'upcoming'
                      ? 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'
                      : 'bg-secondary/20 text-secondary-dark dark:text-secondary',
                  )}
                >
                  {it.phase}
                </span>
                <h3 className="mb-1.5 font-heading text-lg font-bold text-neutral-900 dark:text-white">{it.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{it.text}</p>
              </motion.div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
