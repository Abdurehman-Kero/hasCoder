import ScrollReveal from '@/components/ui/ScrollReveal'

const pillars = [
  {
    n: '1',
    title: 'Learn',
    text: 'Build real Python skills and problem-solving habits, one clear idea at a time — no experience needed to start.',
  },
  {
    n: '2',
    title: 'Grow',
    text: 'Practise alongside your peers, ask questions freely and become a little more confident and capable every day.',
  },
  {
    n: '3',
    title: 'Lead',
    text: 'Take what you learned, help the next student and teach what you know — students teaching students.',
  },
]

/** White three-column card that floats over the wave at the bottom of the hero. */
export default function Pillars() {
  return (
    <section className="relative z-20 -mt-16 pb-14 sm:-mt-24 md:-mt-28 md:pb-20">
      <div className="mx-auto max-w-5xl px-4">
        <ScrollReveal>
          <div className="grid divide-y divide-neutral-200 rounded-lg bg-white shadow-[0_12px_40px_-12px_rgba(48,64,96,0.25)] md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-white/10 dark:bg-dark-card">
            {pillars.map((p) => (
              <div key={p.title} className="px-7 py-8 text-center sm:px-9">
                <span className="bg-gradient-to-b from-[#e2541a] to-[#6b1d06] bg-clip-text font-heading text-5xl font-extrabold text-transparent">
                  {p.n}
                </span>
                <h3 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy uppercase dark:text-white">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-navy/70 dark:text-neutral-300">{p.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
