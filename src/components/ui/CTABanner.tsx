import { motion } from 'framer-motion'
import Button from './Button'

interface Props {
  title: string
  subtitle?: string
  primaryLabel: string
  primaryTo?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryTo?: string
  secondaryHref?: string
}

export default function CTABanner({
  title,
  subtitle,
  primaryLabel,
  primaryTo,
  primaryHref,
  secondaryLabel,
  secondaryTo,
  secondaryHref,
}: Props) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 md:py-28">
      <div className="gradient-hero absolute inset-0" />
      <div className="ethiopian-pattern-light absolute inset-0 opacity-40" />
      <div className="relative flex w-full flex-col items-center justify-center px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex w-full max-w-4xl flex-col items-center text-center"
        >
          <h2 className="text-balance mb-5 w-full font-heading text-2xl leading-tight font-bold text-white sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-balance mb-2 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
              {subtitle}
            </p>
          )}
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 pt-2 sm:mt-10 sm:flex-row sm:gap-6">
            <Button
              variant="secondary"
              to={primaryTo}
              href={primaryHref}
              className="w-[190px] justify-center py-2 text-xs font-medium shadow-md hover:shadow-lg sm:w-[210px] sm:py-2.5 sm:text-sm"
            >
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button
                variant="outlineLight"
                to={secondaryTo}
                href={secondaryHref}
                className="w-[190px] justify-center py-2 text-xs font-medium sm:w-[210px] sm:py-2.5 sm:text-sm"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
