import { motion } from 'framer-motion'
import Button from './Button'

interface Props {
  title: string
  subtitle?: string
  /** small label above the headline, shown as "– Label" */
  eyebrow?: string
  primaryLabel: string
  primaryTo?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryTo?: string
  secondaryHref?: string
}

/** Clean light banner: eyebrow + headline on the left, flat orange button(s) on the right. */
export default function CTABanner({
  title,
  subtitle,
  eyebrow = 'Join us',
  primaryLabel,
  primaryTo,
  primaryHref,
  secondaryLabel,
  secondaryTo,
  secondaryHref,
}: Props) {
  return (
    <section className="relative border-t border-navy/5 bg-soft py-16 sm:py-20 md:py-24 dark:border-white/5 dark:bg-dark-surface">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16"
      >
        <div>
          <p className="mb-3 text-sm font-semibold text-primary">– {eyebrow}</p>
          <h2 className="text-balance font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl dark:text-white">{title}</h2>
          {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/70 dark:text-neutral-300">{subtitle}</p>}
        </div>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:justify-end">
          <Button variant="primary" to={primaryTo} href={primaryHref} size="lg" className="px-7 py-3">
            {primaryLabel}
          </Button>
          {secondaryLabel && (
            <Button variant="outline" to={secondaryTo} href={secondaryHref} size="lg" className="px-7 py-3">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </motion.div>
    </section>
  )
}
