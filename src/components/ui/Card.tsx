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
      whileHover={hoverable ? { y: -6, scale: 1.015 } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative z-10 h-full rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm transition-shadow duration-300 md:p-8 dark:border-neutral-800 dark:bg-dark-card',
        hoverable && 'hover:shadow-xl',
        className,
      )}
    >
      {icon && (
        <div className="gradient-primary mb-5 flex h-14 w-14 items-center justify-center rounded-xl text-2xl text-white">
          {icon}
        </div>
      )}
      <h3 className="mb-3 font-heading text-xl font-bold text-neutral-900 dark:text-white">{title}</h3>
      {description && <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>}
      {children}
    </motion.div>
  )
}
