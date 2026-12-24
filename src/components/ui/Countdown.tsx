import { useEffect, useState } from 'react'

function parts(target: number) {
  const diff = Math.max(0, target - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export default function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime()
  const [t, setT] = useState(() => parts(target))
  useEffect(() => {
    const id = setInterval(() => setT(parts(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const cells: [number, string][] = [
    [t.days, 'Days'],
    [t.hours, 'Hours'],
    [t.minutes, 'Minutes'],
    [t.seconds, 'Seconds'],
  ]
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5" role="timer" aria-label="Countdown to the next cohort">
      {cells.map(([n, label]) => (
        <div
          key={label}
          className="w-[72px] rounded-xl border border-neutral-100 bg-white px-2 py-3 text-center shadow-sm sm:w-24 sm:py-4 dark:border-neutral-800 dark:bg-dark-card"
        >
          <div className="font-heading text-3xl font-semibold text-primary tabular-nums sm:text-4xl dark:text-primary-light">
            {String(n).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[10px] font-semibold tracking-wider text-neutral-500 uppercase sm:text-xs">{label}</div>
        </div>
      ))}
    </div>
  )
}
