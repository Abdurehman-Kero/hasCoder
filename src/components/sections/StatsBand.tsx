import { CalendarDays, Clock, Gift, Award } from 'lucide-react'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { programFacts, site } from '@/config/site'

/** Only figures that follow directly from the program format — no invented numbers. */
export default function StatsBand() {
  return (
    <section className="relative -mt-1 py-12 md:py-16">
      <div className="gradient-hero absolute inset-0" />
      <div className="ethiopian-pattern-light absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="mx-auto grid w-full grid-cols-2 gap-8 md:grid-cols-4">
          <AnimatedCounter end={programFacts.totalDays} label="Class days" icon={<CalendarDays />} />
          <AnimatedCounter end={programFacts.totalHours} label="Hours of learning" icon={<Clock />} />
          <AnimatedCounter end={100} suffix="%" label="Free for students" icon={<Gift />} />
          <AnimatedCounter end={site.cohort1.year} plain label="First cohort" icon={<Award />} />
        </div>
      </div>
    </section>
  )
}
