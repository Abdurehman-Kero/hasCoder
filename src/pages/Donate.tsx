import { useState } from 'react'
import { BookOpenText, Building2, Check, Copy, ExternalLink, GraduationCap, Handshake, Heart, Landmark, Laptop, Mail, Send, Smartphone, Wallet } from 'lucide-react'
import type { ComponentType } from 'react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import FormStatus from '@/components/ui/FormStatus'
import { Honeypot, Input, Select, Textarea } from '@/components/ui/Field'
import { TelegramIcon } from '@/components/layout/icons'
import { donationKindLabels, fetchDonationMethods, fetchSupporters, safeUrl, type DonationKind, type DonationMethod } from '@/lib/api'
import { hasBackend } from '@/lib/supabase'
import { useLoad } from '@/hooks/useLoad'
import { useSubmit } from '@/hooks/useSubmit'
import { usePageMeta } from '@/hooks/usePageMeta'
import { site } from '@/config/site'

const covers = [
  { icon: BookOpenText, title: 'Learning materials', text: 'Printed exercises, notebooks and stationery for every student.' },
  { icon: Laptop, title: 'Lab & equipment', text: 'Laptops, projectors and internet so no student has to share one screen.' },
  { icon: GraduationCap, title: 'Certificates', text: 'The joint certificate every graduate takes home.' },
  { icon: Heart, title: 'More seats', text: 'Reaching more schools and running the bootcamp every summer — always free.' },
]

const kindIcon: Record<DonationKind, ComponentType<{ className?: string }>> = {
  bank: Landmark,
  mobile: Smartphone,
  online: Wallet,
  other: Wallet,
}

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          setTimeout(() => setDone(false), 1800)
        } catch {
          /* clipboard blocked — the number is still visible to copy by hand */
        }
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/30 px-3 py-1 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white dark:text-primary-light"
      aria-label="Copy account number"
    >
      {done ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {done ? 'Copied' : 'Copy'}
    </button>
  )
}

function MethodCard({ m }: { m: DonationMethod }) {
  const Icon = kindIcon[m.kind] ?? Wallet
  const link = safeUrl(m.link_url)
  return (
    <div className="flex h-full flex-col rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
      <div className="mb-4 flex items-center gap-3">
        <span className="gradient-primary flex h-12 w-12 items-center justify-center rounded-xl text-white">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-bold text-neutral-900 dark:text-white">{m.label}</h3>
          <p className="text-xs font-semibold tracking-wide text-primary uppercase dark:text-primary-light">{donationKindLabels[m.kind]}</p>
        </div>
      </div>
      {m.account_name && (
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Account name: <strong className="text-neutral-900 dark:text-white">{m.account_name}</strong>
        </p>
      )}
      {m.account_number && (
        <div className="mt-2 flex flex-wrap items-center gap-3 rounded-xl bg-neutral-50 px-4 py-3 dark:bg-dark-surface">
          <span className="font-mono text-base font-semibold break-all text-neutral-900 dark:text-white">{m.account_number}</span>
          <CopyButton text={m.account_number} />
        </div>
      )}
      {m.instructions && <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-neutral-600 dark:text-neutral-400">{m.instructions}</p>}
      {link && (
        <div className="mt-auto pt-5">
          <Button variant="primary" size="sm" href={link}>
            Give online <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  )
}

export default function Donate() {
  usePageMeta('Donate', 'Keep HAS Coders free for every student. Donate money, equipment or materials, or sponsor a cohort.')
  const methods = useLoad(() => (hasBackend ? fetchDonationMethods(true) : Promise.resolve([] as DonationMethod[])), [])
  const supporters = useLoad(() => (hasBackend ? fetchSupporters(true) : Promise.resolve([])), [])
  const { status, result, onSubmit } = useSubmit('donation-pledge', (f) => `HAS Coders donation — ${f.name ?? ''}`)

  const ways = methods.data ?? []
  const people = supporters.data ?? []

  return (
    <>
      <PageHero
        title="Donate"
        description="HAS Coders is free for every student. Your gift keeps every seat free and helps us reach more high-school students every summer."
        image="/images/class-teaching.webp"
        imagePosition="center 35%"
        icon={<Heart className="h-9 w-9 text-secondary" />}
      />

      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Where Your Gift Goes" subtitle="We’re students teaching students, so there are no salaries — support goes into the classroom." />
          <div className="grid gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {covers.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-neutral-100 bg-white p-6 text-center shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <div className="gradient-gold mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-neutral-900">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-bold text-neutral-900 dark:text-white">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{c.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="give" className="ethiopian-pattern bg-neutral-50 py-16 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeading title="Ways to Give" subtitle="Choose what is easiest for you. Please tell us when you give, so we can say thank you." />
          {ways.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {ways.map((m) => (
                <ScrollReveal key={m.id}>
                  <MethodCard m={m} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="mx-auto max-w-2xl rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-lg sm:p-10 dark:border-neutral-800 dark:bg-dark-card">
                <div className="gradient-primary mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white">
                  <Heart className="h-8 w-8" />
                </div>
                <h3 className="mb-3 font-heading text-2xl font-bold text-neutral-900 dark:text-white">Contact us to give</h3>
                <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Our online payment details are being finalised. Message us and we will share exactly how to send your gift — and how it will be used.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="primary" href={`mailto:${site.email}?subject=${encodeURIComponent('Donating to HAS Coders')}`}>
                    <Mail className="h-4 w-4" /> Email us
                  </Button>
                  <Button variant="outline" href={site.telegramUrl}>
                    <TelegramIcon className="h-4 w-4" width={16} height={16} /> Telegram
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="mb-3 font-heading text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-white">Tell us you’re giving</h2>
            <p className="mb-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
              Sent a gift, or want to give something other than money — laptops, printing, a lab, a talk? Fill in the form and we’ll get back to you personally.
            </p>
            <p className="text-sm leading-relaxed text-neutral-500">
              We’re a volunteer, student-run program. We’re happy to answer any question about how contributions are used — just ask.
            </p>
          </div>
          <div className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="relative space-y-4 rounded-3xl border border-neutral-100 bg-white p-6 shadow-lg sm:p-8 dark:border-neutral-800 dark:bg-dark-card"
            >
              <Honeypot />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Your name" name="name" required autoComplete="name" />
                <Input label="Email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="What would you like to give?"
                  name="gift_type"
                  required
                  options={['Money', 'Laptops / equipment', 'Printing & stationery', 'Lab space or hosting', 'A guest talk', 'Something else']}
                />
                <Input label="Amount (optional)" name="amount" placeholder="e.g. 2,000 ETB / $20" />
              </div>
              <Select label="Credit" name="credit" options={['Thank me publicly', 'Keep me anonymous']} placeholder="Optional" />
              <Textarea label="Message (optional)" name="message" placeholder="Anything we should know — e.g. which bank, transaction reference, or when it can be collected." />
              <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
                <Send className="h-4 w-4" /> Send
              </Button>
              <FormStatus status={status} result={result} doneText="Thank you so much! We’ll be in touch very soon." />
            </form>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading title="Companies & Organizations" subtitle="Sponsor a cohort, equip a lab, or send an engineer to speak at our Career Day." />
          <ScrollReveal>
            <div className="flex flex-col items-center gap-6 rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left dark:border-neutral-800 dark:bg-dark-card">
              <div className="gradient-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-neutral-900">
                <Building2 className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <p className="mb-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
                  We’re looking for representatives of IT companies to talk to our students, and for corporate sponsors who want to invest in
                  Ethiopia’s next generation of programmers. Get in touch and we’ll send you a short overview.
                </p>
                <Button variant="primary" size="sm" href={`mailto:${site.email}?subject=${encodeURIComponent('Sponsoring HAS Coders')}`}>
                  Become a sponsor
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading title="Thank You to Our Supporters" subtitle="HAS Coders exists because of people and organizations who believed in a group of students with an idea." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {site.partners.map((p) => (
              <li key={p.name} className="flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                <span className="gradient-gold flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-neutral-900">
                  <Handshake className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-neutral-900 dark:text-white">{p.name}</span>
                  <span className="block text-sm text-neutral-500">{p.role}</span>
                </span>
              </li>
            ))}
            {people.map((s) => {
              const link = safeUrl(s.link_url)
              const body = (
                <>
                  <span className="block font-semibold text-neutral-900 dark:text-white">{s.name}</span>
                  {s.note && <span className="block text-sm text-neutral-500">{s.note}</span>}
                </>
              )
              return (
                <li key={s.id} className="flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <span className="gradient-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    {s.kind === 'organization' ? <Building2 className="h-5 w-5" /> : <Heart className="h-5 w-5" />}
                  </span>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      {body}
                    </a>
                  ) : (
                    <span>{body}</span>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="mt-6 text-center text-sm text-neutral-500">Some of our supporters prefer to stay anonymous — thank you too.</p>
        </div>
      </section>

      <CTABanner
        title="Can’t give right now? You can still help."
        subtitle="Volunteer to teach, spread the word, or join the list for Summer 2027."
        primaryLabel="Get Involved"
        primaryTo="/get-involved"
        secondaryLabel="Other ways to help"
        secondaryTo="/support"
      />
    </>
  )
}
