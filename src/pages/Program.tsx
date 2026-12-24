import { Check, Sparkles } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import ProgramGlance from '@/components/sections/ProgramGlance'
import FaqSection from '@/components/sections/FaqSection'
import { learningAreas } from '@/data/learning'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'

const session = [
  { t: 'Concept', d: 'A short, clear lesson on one new idea, with live examples.' },
  { t: 'Guided practice', d: 'Try it yourself straight away, with instructors walking the room.' },
  { t: 'Problem lab', d: 'Longer problems that mix the day’s idea with earlier ones.' },
  { t: 'Wrap-up', d: 'Review the solutions, ask questions, preview tomorrow.' },
]

export default function Program() {
  usePageMeta('Program', 'A free two-week Python & algorithms bootcamp for high school students in Addis Ababa. See what you will learn and how a session works.')
  return (
    <>
      <PageHero
        title="Our Program"
        description="A free, hands-on Python and algorithms bootcamp — designed to take you from your first program to real problem-solving."
        image="/images/class-teaching.webp"
        imagePosition="center 45%"
        badge="2 weeks · 5 days a week · 3 hours a day"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="At a Glance" subtitle="The essentials of the HAS Coders bootcamp." />
          <ProgramGlance />
        </div>
      </section>

      <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl space-y-20 px-4 md:space-y-28">
          <SectionHeading title="What You’ll Learn" subtitle="Five pillars, each building on the last." className="!mb-0" />
          {learningAreas.map((a, i) => {
            const flip = i % 2 === 1
            return (
              <div key={a.id} id={a.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <ScrollReveal direction={flip ? 'left' : 'right'} className={cn(flip && 'lg:order-2')}>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="gradient-primary flex h-12 w-12 items-center justify-center rounded-xl text-white">
                      <a.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase dark:text-primary-light">Pillar {i + 1}</span>
                  </div>
                  <h3 className="mb-3 font-heading text-2xl font-bold text-neutral-900 md:text-3xl dark:text-white">{a.title}</h3>
                  <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">{a.description}</p>
                  <div className="grid gap-6 rounded-2xl border border-neutral-100 bg-white p-5 sm:grid-cols-2 dark:border-neutral-800 dark:bg-dark-card">
                    <div>
                      <h4 className="mb-2.5 text-xs font-bold tracking-wider text-neutral-900 uppercase dark:text-white">Objectives</h4>
                      <ul className="space-y-2">
                        {a.objectives.map((o) => (
                          <li key={o} className="flex gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-light" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2.5 text-xs font-bold tracking-wider text-neutral-900 uppercase dark:text-white">Benefits</h4>
                      <ul className="space-y-2">
                        {a.benefits.map((b) => (
                          <li key={b} className="flex gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-secondary-dark dark:text-secondary" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal direction={flip ? 'right' : 'left'} className={cn(flip && 'lg:order-1')}>
                  <div className={cn('relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br p-8 shadow-xl', a.tone)}>
                    <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-white/10" />
                    <div className="absolute -bottom-12 -left-8 h-52 w-52 rounded-full bg-white/10" />
                    <div className="relative text-center text-white">
                      <a.icon className="mx-auto mb-4 h-16 w-16 sm:h-20 sm:w-20" strokeWidth={1.5} />
                      <p className="font-heading text-xl font-bold sm:text-2xl">{a.title}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            )
          })}
        </div>
      </section>

      <section className="ethiopian-pattern bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="A Typical Session" subtitle="Three hours, a clear rhythm." />
          <ol className="grid gap-6 md:grid-cols-4">
            {session.map((s, i) => (
              <ScrollReveal key={s.t} delay={i * 0.12}>
                <li className="relative h-full list-none rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary font-heading font-bold text-white">{i + 1}</span>
                  <h3 className="mb-1 font-heading text-lg font-bold text-neutral-900 dark:text-white">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{s.d}</p>
                </li>
              </ScrollReveal>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Button variant="primary" to="/syllabus">
              See the day-by-day syllabus
            </Button>
          </div>
        </div>
      </section>

      <FaqSection />
      <CTABanner
        title="Ready to learn Python?"
        subtitle="Free for every student. No experience needed."
        primaryLabel="Apply as a Student"
        primaryTo="/apply"
        secondaryLabel="Ask a Question"
        secondaryTo="/contact"
      />
    </>
  )
}
