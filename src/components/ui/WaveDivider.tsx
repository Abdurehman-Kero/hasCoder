import { cn } from '@/lib/cn'

/** Curved bottom edge that carries a dark/ember banner into the white section below it. */
export default function WaveDivider({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('pointer-events-none absolute right-0 left-0 block', flip ? 'top-[-1px] rotate-180' : 'bottom-[-1px]', 'block h-[48px] w-full fill-white sm:h-[80px] md:h-[110px] dark:fill-dark-bg', className)}
    >
      <path d="M0,62 C220,112 430,96 720,52 C1010,8 1210,34 1440,96 L1440,120 L0,120 Z" />
    </svg>
  )
}
