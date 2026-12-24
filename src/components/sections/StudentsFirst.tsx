import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'

/** "By high schoolers, for high schoolers" — the core promise of HAS Coders. */
export default function StudentsFirst({ tone = 'light' }: { tone?: 'light' | 'muted' }) {
  return (
    <section className={tone === 'muted' ? 'bg-neutral-50 py-16 md:py-20 dark:bg-dark-surface' : 'bg-white py-16 md:py-20 dark:bg-dark-bg'}>
      <div className="mx-auto max-w-6xl px-4">
        <ScrollReveal>
          <div className="grid items-center gap-8 rounded-2xl border border-navy/5 bg-soft p-8 sm:p-10 lg:grid-cols-[1.5fr_1fr] dark:border-white/10 dark:bg-dark-card">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">Our story</p>
              <h2 className="mb-4 font-heading text-2xl font-semibold text-navy sm:text-3xl dark:text-white">By high schoolers, for high schoolers</h2>
              <p className="mb-3 leading-relaxed text-navy/70 dark:text-neutral-300">
                HAS Coders was started by high school students who wanted every classmate to have the chance to learn programming —
                without needing money, connections or prior experience.
              </p>
              <p className="leading-relaxed text-navy/70 dark:text-neutral-300">
                Our instructors, organizers and teaching assistants are students too. They remember what it feels like to start from
                zero, and that makes the classroom friendlier.
              </p>
            </div>
            <div className="lg:text-right">
              <Button to="/apply" variant="primary" size="lg">
                Join the next cohort
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
