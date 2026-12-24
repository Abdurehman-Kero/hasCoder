import { Eye, Target, Lightbulb, Hammer, Repeat, Users, Gift, Sprout, Handshake } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Card from '@/components/ui/Card'
import Timeline from '@/components/ui/Timeline'
import CTABanner from '@/components/ui/CTABanner'
import Roots from '@/components/sections/Roots'
import { journey } from '@/data/timeline'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const values = [
  { icon: <Users />, title: 'Peer-led learning', description: 'Students teach students. Nobody explains it better than someone who learned it last year.' },
  { icon: <Gift />, title: 'Free & accessible', description: 'No tuition, no hidden costs. If you are curious and willing to work, there is a seat for you.' },
  { icon: <Lightbulb />, title: 'Thinking over memorising', description: 'We care more about how you solve a problem than whether you remember a command.' },
  { icon: <Sprout />, title: 'Give back & grow', description: 'Today’s students become tomorrow’s instructors, so every cohort strengthens the next.' },
]

const how = [
  { icon: <Lightbulb />, title: 'Learn the idea', text: 'Each session starts with a short, clear explanation of one new concept, with examples you can run.' },
  { icon: <Hammer />, title: 'Practise by doing', text: 'Most of the time is hands-on: you write code at your own computer while instructors help you get unstuck.' },
  { icon: <Repeat />, title: 'Review & level up', text: 'We revisit what we learned, tackle new problems, and add stretch challenges for fast learners.' },
]

export default function About() {
  usePageMeta('About', 'HAS Coders is a free, student-led Python and algorithms bootcamp for Ethiopian high school students, built by AddisCoder graduates.')
  return (
    <>
      <PageHero
        title="About HAS Coders"
        description="Learn about our story, our mission and the students behind the bootcamp."
        image="/images/class-lab.webp"
        imagePosition="center 40%"
        badge="Student-led · Free · Open to all"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <h2 className="mb-6 font-heading text-3xl font-bold text-neutral-900 md:text-4xl dark:text-white">Our Story</h2>
            <div className="space-y-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
              <p>
                HAS Coders began with a simple thought: <strong className="text-neutral-900 dark:text-white">what we learned should not stop with us.</strong>{' '}
                Our founders are graduates of AddisCoder, the free summer program that introduces Ethiopian high schoolers to programming and
                algorithms. They came out of it with new skills — and the wish that more students could have the same experience.
              </p>
              <p>
                So they built HAS Coders: a free, hands-on Python and algorithms bootcamp, designed and taught by students for other high
                school students. No teachers from far away — just peers who remember exactly what it was like to write their first line of
                code.
              </p>
              <p>
                Our first cohort ran in 2026 in collaboration with the <strong className="text-neutral-900 dark:text-white">{site.venue.name}</strong>: two weeks,
                five days a week, three hours a day, with guest speakers and a joint certificate at the end. And we are not stopping — the
                program returns next summer, and the summer after that.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-3 -rotate-2 rounded-3xl bg-primary/15" />
              <img
                src="/images/class-hands-on.webp"
                alt="Students working at computers during Cohort 1"
                loading="lazy"
                className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="ethiopian-pattern bg-neutral-50 py-20 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
          <ScrollReveal>
            <Card
              icon={<Eye />}
              title="Our Vision"
              description="A future where every high school student in Ethiopia can learn to code and think like a problem-solver, whatever school they attend and wherever they come from."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <Card
              icon={<Target />}
              title="Our Mission"
              description="To give high schoolers a free, friendly first step into Python, algorithms and problem-solving through student-led, hands-on teaching — and to keep the cycle going year after year."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="How a Session Works" subtitle="Short explanations, lots of practice and a friendly room." />
          <div className="grid gap-8 pt-2 md:grid-cols-3">
            {how.map((h, i) => (
              <ScrollReveal key={h.title} delay={i * 0.15}>
                <div className="relative h-full rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <span className="absolute -top-4 left-8 flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-heading font-bold text-neutral-900 shadow">
                    {i + 1}
                  </span>
                  <div className="gradient-primary mb-5 flex h-14 w-14 items-center justify-center rounded-xl text-white">{h.icon}</div>
                  <h3 className="mb-2 font-heading text-xl font-bold text-neutral-900 dark:text-white">{h.title}</h3>
                  <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{h.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Core Values" subtitle="The principles that guide everything we do." />
          <div className="grid gap-8 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <Card {...v} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Our Journey & Goals" subtitle="From a classroom idea to a program that keeps growing." />
          <Timeline items={journey} />
        </div>
      </section>

      <section className="bg-neutral-50 py-20 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto max-w-4xl px-4">
          <ScrollReveal>
            <div className="flex flex-col items-center gap-6 rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left dark:border-neutral-800 dark:bg-dark-card">
              <div className="gradient-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-neutral-900">
                <Handshake className="h-8 w-8" />
              </div>
              <div>
                <h3 className="mb-1 font-heading text-xl font-bold text-neutral-900 dark:text-white">In partnership with {site.partners[0].name}</h3>
                <p className="text-neutral-600 dark:text-neutral-400">{site.partners[0].blurb}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Roots />
      <CTABanner
        title="Be part of the next cohort"
        subtitle="Whether you want to learn, teach or support — there’s a place for you at HAS Coders."
        primaryLabel="Get Involved"
        primaryTo="/get-involved"
        secondaryLabel="Apply as a Student"
        secondaryTo="/apply"
      />
    </>
  )
}
