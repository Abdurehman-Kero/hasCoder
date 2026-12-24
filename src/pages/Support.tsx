import { BookOpenText, Building2, HeartHandshake, Laptop, Mail, Megaphone, Mic2 } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import { TelegramIcon } from '@/components/layout/icons'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const ways = [
  {
    icon: <BookOpenText />,
    title: 'Sponsor Materials',
    description: 'Printed exercises, notebooks, stationery and certificates for a cohort of students.',
  },
  {
    icon: <Laptop />,
    title: 'Equipment & Lab Access',
    description: 'Laptops, projectors, internet access or a computer lab where we can run the next cohort.',
  },
  {
    icon: <Building2 />,
    title: 'Host a Cohort',
    description: 'Schools, STEM centers and universities: open your doors and we’ll bring the curriculum and the instructors.',
  },
  {
    icon: <Mic2 />,
    title: 'Speak to Our Students',
    description: 'Engineers, researchers and founders: share your journey in a guest talk or a Career Day session.',
  },
  {
    icon: <HeartHandshake />,
    title: 'Financial Support',
    description: 'Contribute to keep every seat free. See the ways to give on our Donate page — and ask us how contributions are used.',
  },
  {
    icon: <Megaphone />,
    title: 'Spread the Word',
    description: 'Tell students, parents and teachers about HAS Coders — a share is a seat filled.',
  },
]

export default function Support() {
  usePageMeta('Support Us', 'Help keep HAS Coders free: sponsor materials, share equipment, host a cohort, speak to students or contribute.')
  return (
    <>
      <PageHero
        title="Support Our Mission"
        description="HAS Coders is free for every student. Your support keeps it that way — and helps us reach more of them."
        image="/images/class-lab.webp"
        imagePosition="center 40%"
        icon={<HeartHandshake className="h-9 w-9 text-secondary" />}
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Ways to Help" subtitle="Every kind of support — time, tools, space or funds — turns into a seat in our next class." />
          <div className="grid gap-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((w, i) => (
              <ScrollReveal key={w.title} delay={(i % 3) * 0.12}>
                <Card {...w}>
                  {w.title === 'Financial Support' && (
                    <Button variant="primary" size="sm" to="/donate" className="mt-4">
                      Donate
                    </Button>
                  )}
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ethiopian-pattern bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading title="How to Contribute" subtitle="We keep things personal and transparent. Reach out and we’ll talk it through." />
          <ScrollReveal>
            <div className="grid gap-6 rounded-3xl border border-neutral-100 bg-white p-6 shadow-lg sm:grid-cols-2 sm:p-10 dark:border-neutral-800 dark:bg-dark-card">
              <div className="rounded-2xl bg-neutral-50 p-6 text-center dark:bg-dark-surface">
                <Mail className="mx-auto mb-3 h-8 w-8 text-primary dark:text-primary-light" />
                <h3 className="mb-1 font-heading text-lg font-bold text-neutral-900 dark:text-white">Email us</h3>
                <p className="mb-4 text-sm break-all text-neutral-600 dark:text-neutral-400">{site.email}</p>
                <Button variant="primary" size="sm" href={`mailto:${site.email}?subject=${encodeURIComponent('Supporting HAS Coders')}`}>
                  Write an email
                </Button>
              </div>
              <div className="rounded-2xl bg-neutral-50 p-6 text-center dark:bg-dark-surface">
                <TelegramIcon className="mx-auto mb-3 h-8 w-8 text-primary dark:text-primary-light" width={32} height={32} />
                <h3 className="mb-1 font-heading text-lg font-bold text-neutral-900 dark:text-white">Message on Telegram</h3>
                <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">@{site.telegramHandle}</p>
                <Button variant="primary" size="sm" href={site.telegramUrl}>
                  Open Telegram
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading title="Our Partners" subtitle="Thank you to the organizations that already stand with us." />
          {site.partners.map((p) => (
            <ScrollReveal key={p.name}>
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left dark:border-neutral-800 dark:bg-dark-card">
                <div className="gradient-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-neutral-900">
                  <Building2 className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 dark:text-white">{p.name}</h3>
                  <p className="mb-1 text-sm font-semibold text-primary dark:text-primary-light">{p.role}</p>
                  <p className="text-neutral-600 dark:text-neutral-400">{p.blurb}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
          <p className="mt-8 text-center text-neutral-600 dark:text-neutral-400">
            Your organization could be next. <a className="font-semibold text-primary hover:underline dark:text-primary-light" href={`mailto:${site.email}`}>Let’s talk.</a>
          </p>
        </div>
      </section>

      <CTABanner
        title="Together we can teach the next generation"
        subtitle="One cohort at a time, we’re growing a community of Ethiopian students who code, solve problems and give back."
        primaryLabel="Get Involved"
        primaryTo="/get-involved"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
