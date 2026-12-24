import { Mail, MapPin, Send, ExternalLink } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import FormStatus from '@/components/ui/FormStatus'
import { Honeypot, Input, Textarea } from '@/components/ui/Field'
import { FacebookIcon, InstagramIcon, LinkedInIcon, TelegramIcon, YouTubeIcon } from '@/components/layout/icons'
import { useSubmit } from '@/hooks/useSubmit'
import { usePageMeta } from '@/hooks/usePageMeta'
import { site } from '@/config/site'

export default function Contact() {
  usePageMeta('Contact', 'Contact HAS Coders by email or Telegram, or send us a message about applying, volunteering, partnerships and more.')
  const { status, result, onSubmit } = useSubmit('contact', (f) => `HAS Coders — ${f.subject ?? 'Message from the website'}`)

  const mapQ = encodeURIComponent(site.venue.mapQuery)
  const socials = [
    { href: site.telegramUrl, label: 'Telegram', Icon: TelegramIcon },
    { href: site.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: site.social.youtube, label: 'YouTube', Icon: YouTubeIcon },
  ].filter((s) => s.href)

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Questions about applying, volunteering or partnering? We’d love to hear from you."
        image="/images/class-teaching.webp"
        imagePosition="center 40%"
        badge="We reply on Telegram and email"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1.4fr_1fr]">
          <ScrollReveal direction="right">
            <h2 className="mb-6 font-heading text-3xl font-bold text-neutral-900 dark:text-white">Send a Message</h2>
            <form onSubmit={onSubmit} className="relative space-y-5">
              <Honeypot />
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Full name" name="name" required placeholder="Your name" autoComplete="name" />
                <Input label="Email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
              </div>
              <Input label="Subject" name="subject" required placeholder="How can we help?" />
              <Textarea label="Message" name="message" required rows={6} placeholder="Your message…" />
              <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
                <Send className="h-4 w-4" /> Send message
              </Button>
              <FormStatus status={status} result={result} doneText="Thank you! We’ll get back to you soon." />
            </form>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <h2 className="mb-6 font-heading text-3xl font-bold text-neutral-900 dark:text-white">Get in Touch</h2>
            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="gradient-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Email</p>
                  <a href={`mailto:${site.email}`} className="font-semibold break-all text-neutral-900 hover:text-primary dark:text-white">
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="gradient-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                  <TelegramIcon />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Telegram</p>
                  <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-900 hover:text-primary dark:text-white">
                    @{site.telegramHandle}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="gradient-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">Location</p>
                  <p className="font-semibold text-neutral-900 dark:text-white">{site.venue.name}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">{site.venue.city}</p>
                </div>
              </li>
            </ul>

            <h3 className="mt-10 mb-4 font-heading text-xl font-bold text-neutral-900 dark:text-white">Follow Us</h3>
            {socials.length > 0 ? (
              <div className="flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary hover:text-white dark:text-primary-light"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-500">More social links coming soon.</p>
            )}
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-neutral-50 py-20 md:py-24 dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Where We Teach" subtitle="Cohort 1 took place at the Kotebe University STEM Center in Addis Ababa." />
          <ScrollReveal>
            <div className="overflow-hidden rounded-3xl border border-neutral-100 shadow-lg dark:border-neutral-800">
              <iframe
                title={`Map: ${site.venue.name}`}
                src={`https://www.google.com/maps?q=${mapQ}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 md:h-[440px]"
                allowFullScreen
              />
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline" size="sm" href={`https://www.google.com/maps/search/?api=1&query=${mapQ}`}>
                Open in Google Maps <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        title="Let’s build something great together"
        subtitle="Whether you’re a student, volunteer, partner or supporter — we’d love to connect."
        primaryLabel="Get Involved"
        primaryTo="/get-involved"
        secondaryLabel="Support Us"
        secondaryTo="/support"
      />
    </>
  )
}
