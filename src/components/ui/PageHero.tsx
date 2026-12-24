import { motion } from 'framer-motion'
import WaveDivider from './WaveDivider'
import type { ReactNode } from 'react'

interface Props {
  title: string
  description?: string
  image: string
  badge?: string
  icon?: ReactNode
  imagePosition?: string
}

/** Inner-page banner: photo → green gradient → pattern, with animated title. */
export default function PageHero({ title, description, image, badge, icon, imagePosition = 'center' }: Props) {
  return (
    <section className="page-hero-padding relative flex min-h-[340px] items-center justify-center overflow-hidden bg-navy-dark md:min-h-[400px]">
      <div className="absolute inset-0 h-full w-full">
        <img
          src={image}
          alt=""
          className="h-full w-full scale-105 object-cover"
          style={{ objectPosition: imagePosition }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 via-navy/70 to-navy-dark/85" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-primary/35" />
        <div className="mesh-pattern-light absolute inset-0 opacity-30" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-12 text-center">
        {icon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/10"
          >
            {icon}
          </motion.div>
        )}
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 rounded-full border border-secondary/40 bg-secondary/20 px-3.5 py-1 text-xs font-semibold tracking-wide text-secondary sm:text-sm"
          >
            {badge}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-balance mb-4 font-heading text-3xl leading-tight font-semibold text-white drop-shadow-md sm:mb-6 sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-balance max-w-2xl text-base leading-relaxed font-normal text-white/90 drop-shadow sm:text-lg md:text-xl"
          >
            {description}
          </motion.p>
        )}
      </div>
      <WaveDivider />
    </section>
  )
}
