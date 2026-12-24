import { Check, GraduationCap, HeartHandshake, Presentation, Handshake, Send } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import FormStatus from '@/components/ui/FormStatus'
import { ChipGroup, Honeypot, Input, Select, Textarea } from '@/components/ui/Field'
import { useSubmit } from '@/hooks/useSubmit'
import { usePageMeta } from '@/hooks/usePageMeta'

const ways = [
  {
    icon: GraduationCap,
    title: 'Join as a Student',
    text: 'In high school (or about to start Grade 9)? Learn Python and problem-solving — free, hands-on and beginner friendly.',
    points: ['No experience required', 'Joint certificate', 'Learn alongside peers'],
    cta: { label: 'Apply as a student', to: '/apply' },
  },
  {
    icon: Presentation,
    title: 'Teach & Mentor',
    text: 'AddisCoder alumni, university students and strong programmers: help us run the next cohort as an instructor or teaching assistant.',
    points: ['Plan and teach sessions', 'Support students in the lab', 'Build your teaching skills'],
    cta: { label: 'Volunteer to teach', to: '/get-involved#volunteer' },
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    text: 'Schools, STEM centers, universities and companies: host a cohort, send a guest speaker or share a lab and equipment.',
    points: ['Host a cohort', 'Guest speakers & career talks', 'Lab space and equipment'],
    cta: { label: 'Become a partner', to: '/support' },
  },
  {
    icon: HeartHandshake,
    title: 'Support the Mission',
    text: 'HAS Coders is free for every student. Help keep it that way with materials, equipment, sponsorship or by spreading the word.',
    points: ['Sponsor materials & certificates', 'Share us with students and parents', 'Introduce us to supporters'],
    cta: { label: 'See how to help', to: '/support' },
  },
]

const skills = [
  'Python',
  'Algorithms',
  'Teaching',
  'Mentoring',
  'Public speaking',
  'Curriculum design',
  'Graphic design',
  'Social media',
  'Photography',
  'Video editing',
  'Event planning',
  'Fundraising',
  'Writing',
  'Other',
]

export default function GetInvolved() {
  usePageMeta('Get Involved', 'Join HAS Coders as a student, volunteer instructor, partner or supporter and help more Ethiopian high schoolers learn to code.')
  const { status, result, onSubmit } = useSubmit('volunteer', (f) => `HAS Coders volunteer application — ${f.name ?? ''}`)

  return (
    <>
      <PageHero
        title="Get Involved"
        description="Every great class needs students, teachers and supporters. Find the way that fits you."
        image="/images/class-hands-on.webp"
        imagePosition="center 55%"
        badge="Students · Volunteers · Partners"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Ways to Contribute" subtitle="Choose how you’d like to make a difference." />
          <div className="grid gap-8 pt-2 md:grid-cols-2">
            {ways.map((w, i) => (
              <ScrollReveal key={w.title} delay={(i % 2) * 0.12}>
                <div className="flex h-full flex-col rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl dark:border-neutral-800 dark:bg-dark-card">
                  <div className="gradient-primary mb-5 flex h-14 w-14 items-center justify-center rounded-xl text-white">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-bold text-neutral-900 dark:text-white">{w.title}</h3>
                  <p className="mb-4 leading-relaxed text-neutral-600 dark:text-neutral-400">{w.text}</p>
                  <ul className="mb-6 space-y-1.5">
                    {w.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                        <Check className="h-4 w-4 text-secondary-dark dark:text-secondary" /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Button variant="outline" size="sm" to={w.cta.to}>
                      {w.cta.label}
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="volunteer" className="ethiopian-pattern scroll-mt-24 bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading title="Volunteer Application" subtitle="Tell us a little about yourself and how you’d like to help the next cohort." />
          <ScrollReveal>
            <form
              onSubmit={onSubmit}
              className="relative space-y-5 rounded-3xl border border-neutral-100 bg-white p-6 shadow-lg sm:p-8 dark:border-neutral-800 dark:bg-dark-card"
            >
              <Honeypot />
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Full name" name="name" required placeholder="Your full name" autoComplete="name" />
                <Input label="Email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Phone or Telegram" name="phone_or_telegram" placeholder="+251… or @username" hint="Optional" />
                <Input label="School / University / Company" name="affiliation" placeholder="Where do you study or work?" />
              </div>
              <ChipGroup label="Skills & interests" name="skills" options={skills} hint="Pick everything that applies." />
              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Role you’re interested in"
                  name="role"
                  required
                  options={['Instructor', 'Teaching assistant', 'Organizer / logistics', 'Media & outreach', 'Guest speaker', 'Not sure yet']}
                />
                <Select
                  label="Availability"
                  name="availability"
                  required
                  options={['Full program (2 weeks)', 'Some days', 'One session / guest talk', 'Remote support only']}
                />
              </div>
              <Select label="Did you attend AddisCoder?" name="addiscoder_alumnus" options={['Yes', 'No']} placeholder="Optional" />
              <Textarea label="Why would you like to help?" name="message" placeholder="Share a few lines about your experience and motivation…" />
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
                  <Send className="h-4 w-4" /> Send application
                </Button>
                <p className="text-xs text-neutral-500">We only use your details to contact you about HAS Coders.</p>
              </div>
              <FormStatus status={status} result={result} doneText="Thank you! We’ll be in touch about the next cohort." />
            </form>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        title="Every contribution counts"
        subtitle="An hour of your time, a laptop for the lab or a kind word to a first-time coder — all of it helps."
        primaryLabel="Support Us"
        primaryTo="/support"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
