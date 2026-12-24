import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Heart, Puzzle, Quote, Users } from 'lucide-react'
import HeroSlider from '@/components/sections/HeroSlider'
import Pillars from '@/components/sections/Pillars'
import StatsBand from '@/components/sections/StatsBand'
import ProgramGlance from '@/components/sections/ProgramGlance'
import NextCohort from '@/components/sections/NextCohort'
import GalleryPreview from '@/components/sections/GalleryPreview'
import StudentsFirst from '@/components/sections/StudentsFirst'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import CodeWindow from '@/components/ui/CodeWindow'
import { learningAreas } from '@/data/learning'
import { cohortDiary } from '@/data/updates'
import { testimonials } from '@/data/alumni'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'

const snippets = [
  {
    tab: 'Your first program',
    level: 'Week 1',
    file: 'hello.py',
    code: `name = "HAS"
print("Hello,", name)
print("2 + 3 =", 2 + 3)`,
    output: 'Hello, HAS\n2 + 3 = 5',
  },
  {
    tab: 'Decisions & loops',
    level: 'Week 1',
    file: 'even_odd.py',
    code: `for n in range(1, 6):
    if n % 2 == 0:
        print(n, "is even")
    else:
        print(n, "is odd")`,
    output: '1 is odd\n2 is even\n3 is odd\n4 is even\n5 is odd',
  },
  {
    tab: 'Binary search',
    level: 'Week 2',
    file: 'search.py',
    code: `def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23], 16))`,
    output: '4',
  },
]

const mission = [
  {
    icon: <Users />,
    title: 'Students Teaching Students',
    description:
      'Our instructors are high school students, not strangers from far away. They remember what it feels like to start from zero — and that makes the classroom friendlier.',
  },
  {
    icon: <Heart />,
    title: 'Free for Everyone',
    description: 'No fees, ever. We believe talent is everywhere in Ethiopia, and the chance to learn to code should be too.',
  },
  {
    icon: <Puzzle />,
    title: 'Problem-Solving First',
    description: 'We teach Python and algorithms as a way of thinking: break the problem down, plan the steps, then write the code.',
  },
]

export default function Home() {
  usePageMeta()
  const [tab, setTab] = useState(0)
  const snip = snippets[tab]

  return (
    <>
      <HeroSlider />
      <Pillars />
      <StatsBand />

      {/* ── Mission ── */}
      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            title="Our Mission"
            subtitle="To give Ethiopian high school students a free, friendly first step into Python, algorithms and problem-solving — taught by students who have walked the path themselves."
          />
          <div className="grid gap-8 pt-2 md:mt-16 md:grid-cols-3">
            {mission.map((m, i) => (
              <ScrollReveal key={m.title} delay={i * 0.15}>
                <Card {...m} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What you'll learn ── */}
      <section className="bg-neutral-50 py-16 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            title="What You’ll Learn"
            subtitle="A hands-on path from your very first program to real problem-solving skills."
          />
          <div className="grid gap-8 pt-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {learningAreas.map((a, i) => (
              <ScrollReveal key={a.id} delay={i * 0.1}>
                <Card icon={<a.icon className="h-6 w-6" />} title={a.title} description={a.short} />
              </ScrollReveal>
            ))}
            <ScrollReveal delay={0.5}>
              <div className="gradient-hero relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 text-white md:p-8">
                <div className="mesh-pattern-light absolute inset-0 opacity-50" />
                <div className="relative">
                  <h3 className="mb-3 font-heading text-xl font-semibold">See the day-by-day plan</h3>
                  <p className="leading-relaxed text-white/85">Two weeks, ten sessions: from “Hello, world” to searching and sorting.</p>
                </div>
                <Link to="/syllabus" className="relative mt-6 inline-flex items-center gap-2 font-semibold text-secondary hover:underline">
                  Open the syllabus <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Program at a glance ── */}
      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="The Program at a Glance" subtitle="Everything you need to know before you apply." />
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-primary/10" />
                <img
                  src="/images/class-lab.webp"
                  alt="A full computer lab of high school students during a HAS Coders session"
                  loading="lazy"
                  className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
                />
              </div>
            </ScrollReveal>
            <ProgramGlance columns={2} />
          </div>
          <div className="mt-14 text-center">
            <Button variant="outline" to="/program">
              Explore the program <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── Code showcase ── */}
      <section className="border-y border-navy/5 bg-soft py-16 md:py-24 dark:border-white/5 dark:bg-dark-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
          <ScrollReveal direction="right">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">From zero to algorithms</p>
            <h2 className="mb-5 font-heading text-3xl leading-tight font-semibold text-navy sm:text-4xl dark:text-white">
              Today a print statement.
              <br />
              Soon, your own algorithms.
            </h2>
            <p className="mb-6 text-base leading-relaxed text-navy/70 sm:text-lg dark:text-neutral-300">
              We start with the smallest possible program and keep adding one idea at a time. By the end of two weeks, you are reading
              and writing code that searches, decides and repeats.
            </p>
            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Code examples">
              {snippets.map((s, i) => (
                <button
                  key={s.tab}
                  role="tab"
                  aria-selected={tab === i}
                  onClick={() => setTab(i)}
                  className={cn(
                    'cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition',
                    tab === i ? 'bg-primary text-white' : 'border border-navy/10 bg-white text-navy hover:border-primary/40 dark:border-white/10 dark:bg-white/5 dark:text-white',
                  )}
                >
                  {s.tab}
                  <span className={cn('ml-2 text-[11px] font-medium', tab === i ? 'text-white/80' : 'text-navy/50 dark:text-white/50')}>{s.level}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left">
            <CodeWindow key={tab} filename={snip.file} code={snip.code} output={snip.output} />
          </ScrollReveal>
        </div>
      </section>

      {/* ── Inside Cohort 1 ── */}
      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Inside Cohort 1" subtitle="How our first three days at the Kotebe University STEM Center went." />
          <div className="grid gap-8 pt-2 md:grid-cols-3">
            {cohortDiary.map((d, i) => (
              <ScrollReveal key={d.day} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="relative h-full rounded-2xl border border-navy/5 bg-soft p-8 dark:border-neutral-800 dark:bg-dark-card"
                >
                  <CalendarDays className="absolute top-6 right-6 h-12 w-12 text-primary/15" />
                  <span className="mb-4 inline-block rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-secondary-dark dark:text-secondary">
                    {d.day}
                  </span>
                  <h3 className="mb-3 font-heading text-xl font-semibold text-navy dark:text-white">{d.title}</h3>
                  <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{d.text}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" to="/updates/cohort-1-days-1-3">
              Read the full recap <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── Student & family voices (renders only when added in data/alumni.ts) ── */}
      {testimonials.length > 0 && (
        <section className="bg-neutral-50 py-16 md:py-24 dark:bg-dark-surface">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading title="Impact Stories" subtitle="Hear from the students and families who have been part of HAS Coders." />
            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <ScrollReveal key={t.name} delay={i * 0.15}>
                  <div className="relative h-full rounded-2xl border border-navy/5 bg-soft p-8 dark:border-neutral-800 dark:bg-dark-card">
                    <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/15" />
                    <p className="relative z-10 mb-6 leading-relaxed text-neutral-700 italic dark:text-neutral-300">“{t.quote}”</p>
                    <p className="font-semibold text-neutral-900 dark:text-white">{t.name}</p>
                    <p className="text-sm text-neutral-500">{t.role}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <NextCohort />
      <GalleryPreview />
      <StudentsFirst />

      <CTABanner
        title="Ready to write your first program?"
        subtitle="Join the next cohort of students learning Python and problem-solving — free, hands-on and beginner friendly."
        primaryLabel="Join the 2027 List"
        primaryTo="/apply"
        secondaryLabel="Support Us"
        secondaryTo="/support"
      />
    </>
  )
}
