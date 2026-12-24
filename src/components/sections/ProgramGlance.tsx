import { Award, CalendarClock, GraduationCap, Hourglass, MapPin, Wallet } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { site } from '@/config/site'

const items = [
  { icon: CalendarClock, label: 'Duration', value: `${site.cohort1.weeks} weeks`, note: 'Cohort 1 started Aug 31, 2026' },
  { icon: Hourglass, label: 'Schedule', value: `${site.cohort1.daysPerWeek} days / week`, note: `${site.cohort1.hoursPerDay} hours every day` },
  { icon: MapPin, label: 'Location', value: 'Kotebe University STEM Center', note: 'Addis Ababa, Ethiopia' },
  { icon: Wallet, label: 'Fee', value: 'Completely FREE', note: 'No cost to apply or attend' },
  { icon: GraduationCap, label: 'Who can join', value: 'Grade 9 and up', note: 'Plus Grade 8 entering Grade 9 · no experience needed' },
  { icon: Award, label: 'You receive', value: 'Joint certificate', note: 'HAS Coders & Kotebe University STEM Center' },
]

export default function ProgramGlance({ columns = 3 }: { columns?: 2 | 3 }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map(({ icon: Icon, label, value, note }, i) => (
        <ScrollReveal key={label} delay={i * 0.07}>
          <div className="flex h-full items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
            <div className="gradient-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">{label}</p>
              <p className="font-heading text-lg leading-snug font-bold text-neutral-900 dark:text-white">{value}</p>
              <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">{note}</p>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  )
}
