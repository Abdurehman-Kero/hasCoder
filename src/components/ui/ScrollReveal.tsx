import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const offsets = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
}

interface Props {
  children: ReactNode
  direction?: keyof typeof offsets
  delay?: number
  duration?: number
  className?: string
}

export default function ScrollReveal({ children, direction = 'up', delay = 0, duration = 0.6, className = '' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
