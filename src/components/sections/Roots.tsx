import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { site } from '@/config/site'

/** Credits AddisCoder — the program HAS Coders' founders graduated from. */
export default function Roots({ tone = 'light' }: { tone?: 'light' | 'muted' }) {
  return (
    <section className={tone === 'muted' ? 'bg-neutral-50 py-20 md:py-24 dark:bg-dark-surface' : 'bg-white py-20 md:py-24 dark:bg-dark-bg'}>
      <div className="mx-auto max-w-6xl px-4">
        <ScrollReveal>
          <div className="gradient-hero relative overflow-hidden rounded-3xl p-8 text-white sm:p-12">
            <div className="ethiopian-pattern-light absolute inset-0 opacity-40" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="mb-3 text-xs font-bold tracking-[0.2em] text-secondary uppercase">Our roots</p>
                <h2 className="mb-4 font-heading text-3xl font-bold sm:text-4xl">Built by AddisCoder graduates</h2>
                <p className="mb-3 leading-relaxed text-white/85">
                  AddisCoder is a free, intensive summer program in Addis Ababa that has introduced high schoolers to programming and
                  algorithms since 2011. Our founders went through it — and left wanting every high school student to have the same chance.
                </p>
                <p className="leading-relaxed text-white/85">
                  HAS Coders is how we pass it on: a short, free, student-led bootcamp that brings Python and problem-solving to even more
                  classrooms.
                </p>
              </div>
              <div className="lg:text-right">
                <a
                  href={site.addiscoderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-6 py-3 font-semibold transition hover:bg-white hover:text-primary"
                >
                  Visit AddisCoder <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-3 text-xs text-white/60">AddisCoder is a separate program — we’re grateful for everything it taught us.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
