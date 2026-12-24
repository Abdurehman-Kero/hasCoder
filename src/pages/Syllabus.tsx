import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, FileText, MapPin, Trophy } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CTABanner from '@/components/ui/CTABanner'
import Button from '@/components/ui/Button'
import { syllabi, type Day } from '@/data/syllabus'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'

function DayCard({ d }: { d: Day }) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg sm:p-6 dark:border-neutral-800 dark:bg-dark-card"
    >
      <header className="mb-4 flex flex-wrap items-center gap-3">
        <span className="gradient-primary flex h-11 min-w-11 items-center justify-center rounded-xl px-2 font-heading text-sm font-bold text-white">
          Day {d.n}
        </span>
        <h3 className="font-heading text-lg font-bold text-neutral-900 sm:text-xl dark:text-white">{d.title}</h3>
        {d.status === 'outline' && (
          <span
            title="Planned path — to be confirmed"
            className="rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] font-bold tracking-wider text-neutral-500 uppercase dark:border-neutral-700"
          >
            Outline
          </span>
        )}
        {d.milestone && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-secondary/20 px-2.5 py-1 text-xs font-bold text-secondary-dark dark:text-secondary">
            <Trophy className="h-3.5 w-3.5" /> {d.milestone}
          </span>
        )}
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { k: 'Part A', p: d.partA },
          { k: 'Part B', p: d.partB },
        ].map(({ k, p }) => (
          <div key={k} className="rounded-xl bg-neutral-50 p-4 dark:bg-dark-surface">
            <p className="mb-1 text-[11px] font-bold tracking-wider text-primary uppercase dark:text-primary-light">{k}</p>
            <p className="font-semibold text-neutral-900 dark:text-white">{p.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {d.topics.map((t) => (
          <span key={t} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary dark:text-primary-light">
            {t}
          </span>
        ))}
        {d.resources?.map((r) => (
          <a
            key={r.href}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-primary/30 px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-white dark:text-primary-light"
          >
            <FileText className="h-3 w-3" /> {r.label}
          </a>
        ))}
      </div>
    </motion.article>
  )
}

export default function Syllabus() {
  usePageMeta('Syllabus', 'The day-by-day HAS Coders syllabus: Python fundamentals in week one, algorithms and problem-solving in week two.')
  const [year, setYear] = useState(syllabi[0].year)
  const s = syllabi.find((x) => x.year === year)!

  return (
    <>
      <PageHero
        title="Course Syllabus"
        description="Two weeks, ten sessions: Python fundamentals first, then algorithms and problem-solving."
        image="/images/class-hands-on.webp"
        imagePosition="center 55%"
        badge="Python · Algorithms · Problem-solving"
      />

      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-5xl px-4">
          {/* year switcher, like AddisCoder's Syllabus ▸ 2026 / 2025 … menu */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3" role="tablist" aria-label="Choose a cohort">
            {syllabi.map((x) => (
              <button
                key={x.year}
                role="tab"
                aria-selected={year === x.year}
                onClick={() => setYear(x.year)}
                className={cn(
                  'cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-semibold transition',
                  year === x.year
                    ? 'border-primary bg-primary text-white shadow-lg'
                    : 'border-neutral-200 text-neutral-600 hover:border-primary hover:text-primary dark:border-neutral-700 dark:text-neutral-300',
                )}
              >
                {x.year} · {x.label}
                {x.status === 'soon' && <span className="ml-2 text-[10px] font-bold tracking-wider uppercase opacity-70">Soon</span>}
              </button>
            ))}
          </div>

          <ScrollReveal key={year}>
            <div className="mb-14 rounded-3xl border border-neutral-100 bg-neutral-50 p-6 sm:p-8 dark:border-neutral-800 dark:bg-dark-card">
              <h2 className="mb-3 font-heading text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-white">
                {s.year} Course Materials <span className="text-primary dark:text-primary-light">· {s.label}</span>
              </h2>
              <p className="mb-5 leading-relaxed text-neutral-600 dark:text-neutral-400">{s.intro}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary dark:text-primary-light" /> {s.dates}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary dark:text-primary-light" /> {s.venue}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {s.weeks.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-neutral-200 p-10 text-center dark:border-neutral-700">
              <p className="mb-5 text-neutral-600 dark:text-neutral-400">The {s.year} syllabus isn’t published yet. Subscribe to hear when it is.</p>
              <Button variant="primary" to="/apply">
                Get notified
              </Button>
            </div>
          ) : (
            <div className="space-y-16">
              {s.weeks.map((w) => (
                <div key={w.n}>
                  <ScrollReveal>
                    <div className="mb-6 flex flex-wrap items-end gap-x-4 gap-y-1 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                      <h3 className="font-heading text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-white">Week {w.n}</h3>
                      <p className="font-heading text-lg font-semibold text-primary dark:text-primary-light">{w.title}</p>
                      <p className="basis-full text-neutral-600 dark:text-neutral-400">{w.summary}</p>
                    </div>
                  </ScrollReveal>
                  <div className="space-y-5">
                    {w.days.map((d, i) => (
                      <ScrollReveal key={d.n} delay={Math.min(i * 0.06, 0.2)}>
                        <DayCard d={d} />
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {s.weeks.length > 0 && (
            <p className="mt-12 rounded-2xl bg-secondary/10 p-4 text-center text-sm text-neutral-700 dark:text-neutral-300">
              <strong>Guest speaker sessions</strong> are woven in throughout the course. Days tagged <em>Outline</em> show the planned path.
            </p>
          )}
        </div>
      </section>

      <section className="bg-neutral-50 py-16 dark:bg-dark-surface">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <SectionHeading title="Want the course materials?" subtitle="Teachers, schools and students interested in our slides, notebooks or practice problems are welcome to get in touch." className="!mb-8" />
          <Button variant="primary" to="/contact">
            Request materials
          </Button>
        </div>
      </section>

      <CTABanner
        title="Ready to start?"
        subtitle="Next cohort: Summer 2027. Free for every student."
        primaryLabel="Apply as a Student"
        primaryTo="/apply"
        secondaryLabel="Back to the Program"
        secondaryTo="/program"
      />
    </>
  )
}
