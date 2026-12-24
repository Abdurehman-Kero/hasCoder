import { CalendarCheck, ClipboardList, ExternalLink, GraduationCap, PartyPopper, Send, UserCheck } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import FormStatus from '@/components/ui/FormStatus'
import FaqSection from '@/components/sections/FaqSection'
import Countdown from '@/components/ui/Countdown'
import { Honeypot, Input, Select, Textarea } from '@/components/ui/Field'
import { useSubmit } from '@/hooks/useSubmit'
import { usePageMeta } from '@/hooks/usePageMeta'
import { site } from '@/config/site'

const who = [
  { icon: GraduationCap, title: 'Grade 9 and above', text: 'Students starting from Grade 9 are welcome.' },
  { icon: UserCheck, title: 'Grade 8 entering Grade 9', text: 'About to start high school? You can join too.' },
  { icon: ClipboardList, title: 'No experience needed', text: 'We begin with the basics — curiosity is the only requirement.' },
]

const steps = [
  { icon: Send, t: 'Apply', d: 'Fill in the short form. It takes a few minutes.' },
  { icon: CalendarCheck, t: 'Get confirmed', d: 'We contact you with the schedule and what to bring.' },
  { icon: GraduationCap, t: 'Learn for 2 weeks', d: 'Daily hands-on sessions at our host center.' },
  { icon: PartyPopper, t: 'Graduate', d: 'Receive your joint certificate and join our alumni.' },
]

export default function Apply() {
  usePageMeta('Apply', 'Apply to HAS Coders — a free Python & algorithms bootcamp for Ethiopian high school students. No coding experience required.')
  const { status, result, onSubmit } = useSubmit('student-interest', (f) => `HAS Coders ${site.nextCohort.label} — student interest: ${f.name ?? ''}`)
  const open = !!site.applyUrl

  return (
    <>
      <PageHero
        title="Apply to HAS Coders"
        description="Free. Hands-on. Beginner friendly. Learn Python and problem-solving from students who’ve been in your seat."
        image="/images/class-teaching.webp"
        imagePosition="center 45%"
        badge={`${site.nextCohort.label} cohort`}
      />

      {/* status banner */}
      <section className="bg-white pt-16 md:pt-20 dark:bg-dark-bg">
        <div className="mx-auto max-w-4xl px-4">
          <ScrollReveal>
            <div className="gradient-hero relative overflow-hidden rounded-3xl p-8 text-center text-white sm:p-10">
              <div className="ethiopian-pattern-light absolute inset-0 opacity-40" />
              <div className="relative">
                <span className="mb-3 inline-block rounded-full bg-secondary/20 px-3 py-1 text-xs font-bold tracking-wider text-secondary uppercase">
                  {open ? 'Applications open' : 'Applications opening soon'}
                </span>
                <h2 className="mb-3 font-heading text-3xl font-bold sm:text-4xl">{site.nextCohort.label}</h2>
                <p className="mx-auto mb-6 max-w-xl text-white/85">
                  {open
                    ? 'Applications are open. Apply with the button below — it only takes a few minutes.'
                    : `${site.nextCohort.status}. Leave your details below and we’ll contact you the moment applications open — you’ll be first to know.`}
                </p>
                {site.nextCohort.startDate && (
                  <div className="mb-6">
                    <Countdown to={site.nextCohort.startDate} />
                  </div>
                )}
                {open ? (
                  <Button variant="secondary" size="lg" href={site.applyUrl}>
                    Apply now <ExternalLink className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button variant="secondary" size="lg" href="#interest">
                    Register your interest
                  </Button>
                )}
                <p className="mt-5 text-xs text-white/60">
                  Cohort 1 applications closed on {site.cohort1.deadline}; Cohort 1 started {site.cohort1.start}.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Who Can Apply?" subtitle="If you’re curious about coding, you’re in the right place." />
          <div className="grid gap-8 pt-2 md:grid-cols-3">
            {who.map((w, i) => (
              <ScrollReveal key={w.title} delay={i * 0.12}>
                <div className="h-full rounded-2xl border border-neutral-100 bg-white p-7 text-center shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <div className="gradient-primary mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl text-white">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-bold text-neutral-900 dark:text-white">{w.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">{w.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="How It Works" subtitle="Four simple steps from curious to certified." />
          <ol className="grid gap-6 pt-2 md:grid-cols-4">
            {steps.map((s, i) => (
              <ScrollReveal key={s.t} delay={i * 0.1}>
                <li className="relative h-full list-none rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <span className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-heading text-sm font-bold text-neutral-900 shadow">
                    {i + 1}
                  </span>
                  <s.icon className="mb-3 h-7 w-7 text-primary dark:text-primary-light" />
                  <h3 className="mb-1 font-heading text-lg font-bold text-neutral-900 dark:text-white">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{s.d}</p>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="interest" className="ethiopian-pattern scroll-mt-24 bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading
            title={open ? 'Prefer to be notified first?' : 'Register Your Interest'}
            subtitle="Tell us a bit about you. We’ll reach out with next steps as soon as applications open."
          />
          <ScrollReveal>
            <form
              onSubmit={onSubmit}
              className="relative space-y-5 rounded-3xl border border-neutral-100 bg-white p-6 shadow-lg sm:p-8 dark:border-neutral-800 dark:bg-dark-card"
            >
              <Honeypot />
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Student’s full name" name="name" required placeholder="Full name" autoComplete="name" />
                <Select
                  label="Grade"
                  name="grade"
                  required
                  options={['Grade 8 (entering Grade 9)', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="School" name="school" required placeholder="Your school" />
                <Input label="Neighborhood / sub-city" name="area" placeholder="e.g. Kotebe, Bole…" hint="Optional — helps us plan transport and venues." />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Phone or Telegram" name="contact" required placeholder="+251… or @username" />
                <Input label="Email" name="email" type="email" placeholder="you@example.com" hint="Optional" />
              </div>
              <Select
                label="Coding experience"
                name="experience"
                options={['None — complete beginner', 'A little (tried some tutorials)', 'Some (wrote small programs)', 'Quite a lot']}
                placeholder="Optional"
              />
              <Textarea label="Why do you want to join?" name="motivation" placeholder="A few lines are enough — what are you curious about?" />
              <p className="rounded-xl bg-secondary/10 p-3 text-xs text-neutral-600 dark:text-neutral-300">
                If you’re under 18, please let a parent or guardian know you’re applying. They’re welcome to contact us on Telegram{' '}
                <strong>@{site.telegramHandle}</strong> or at {site.email} with any questions.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
                  <Send className="h-4 w-4" /> Register interest
                </Button>
                <p className="text-xs text-neutral-500">Free of charge — no commitment.</p>
              </div>
              <FormStatus status={status} result={result} doneText="You’re on the list! We’ll contact you when applications open." />
            </form>
          </ScrollReveal>
        </div>
      </section>

      <FaqSection />

      <CTABanner
        title="Want to help instead?"
        subtitle="We’re also looking for teaching assistants, instructors and partners for the next cohort."
        primaryLabel="Volunteer to Teach"
        primaryTo="/get-involved#volunteer"
        secondaryLabel="Support Us"
        secondaryTo="/support"
      />
    </>
  )
}
