import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface Props {
  icon?: ReactNode
  title: string
  description?: string
  className?: string
  hoverable?: boolean
  children?: ReactNode
}

export default function Card({ icon, title, description, className = '', hoverable = true, children }: Props) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative z-10 h-full rounded-2xl border border-navy/5 bg-soft p-6 transition-shadow duration-300 md:p-8 dark:border-neutral-800 dark:bg-dark-card',
        hoverable && 'hover:shadow-lg',
        className,
      )}
    >
      {icon && (
        <div className="icon-tile mb-5 flex h-11 w-11 items-center justify-center text-xl">
          {icon}
        </div>
      )}
      <h3 className="mb-3 font-heading text-lg font-bold text-navy dark:text-white">{title}</h3>
      {description && <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>}
      {children}
    </motion.div>
  )
}
