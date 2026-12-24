import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

interface Props {
  end: number
  suffix?: string
  prefix?: string
  label: string
  icon: ReactNode
  duration?: number
  /** use for years etc. so 2026 isn't rendered as "2,026" */
  plain?: boolean
}

/** Stat tile for the green band: icon, count-up number, caption. */
export default function AnimatedCounter({ end, suffix = '', prefix = '', label, icon, duration = 2, plain = false }: Props) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    let start: number | undefined
    let raf = 0
    const tick = (t: number) => {
      start ??= t
      const p = Math.min((t - start) / (duration * 1000), 1)
      setValue(Math.floor((1 - Math.pow(1 - p, 3)) * end))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, end, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group text-center"
    >
      <div className="icon-tile mb-4 inline-flex h-12 w-12 items-center justify-center text-xl transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <div className="mb-2 font-heading text-4xl font-semibold text-navy md:text-5xl dark:text-white">
        {prefix}
        {plain ? value : value.toLocaleString()}
        {suffix}
      </div>
      <div className="text-xs font-medium tracking-wider text-navy/60 uppercase dark:text-white/70">{label}</div>
    </motion.div>
  )
}
