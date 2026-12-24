import { Link } from 'react-router-dom'
import { Mail, MapPin, Send, Heart } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import ThemeToggle from './ThemeToggle'
import { footerQuickLinks, footerSupportLinks } from './navItems'
import { FacebookIcon, InstagramIcon, LinkedInIcon, TelegramIcon, YouTubeIcon } from './icons'
import { site } from '@/config/site'
import { useSubmit } from '@/hooks/useSubmit'
import FormStatus from '@/components/ui/FormStatus'
import { Honeypot } from '@/components/ui/Field'

export default function Footer() {
  const { status, result, onSubmit } = useSubmit('newsletter', 'HAS Coders — keep me updated')

  const socials = [
    { href: site.telegramUrl, label: 'Telegram', Icon: TelegramIcon },
    { href: site.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: site.social.youtube, label: 'YouTube', Icon: YouTubeIcon },
  ].filter((s) => s.href)

  return (
    <footer className="relative bg-neutral-900 text-neutral-400 dark:bg-[#0a120d]">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo onDark to="/" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              A free Python &amp; algorithms bootcamp for Ethiopian high school students — designed and taught by AddisCoder
              graduates. Students teaching students.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-neutral-300 transition hover:bg-secondary hover:text-neutral-900"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {footerQuickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-secondary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-white">Support</h4>
            <ul className="space-y-2.5 text-sm">
              {footerSupportLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="transition-colors hover:text-secondary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-white">Stay Updated</h4>
            <p className="mb-3 text-sm">Subscribe to hear when the next cohort opens for applications.</p>
            <form onSubmit={onSubmit} className="relative flex gap-2">
              <Honeypot />
              <label htmlFor="footer-email" className="sr-only">
                Your email
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                required
                placeholder="Your email"
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-secondary focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-white transition hover:bg-primary-light"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <FormStatus status={status} result={result} doneText="You're on the list — thank you!" />
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-secondary">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <TelegramIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <a href={site.telegramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-secondary">
                  @{site.telegramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span>
                  {site.venue.name}, {site.venue.city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} HAS Coders. All rights reserved.</p>
          <ThemeToggle />
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-accent text-accent" /> by Ethiopian students in Addis Ababa
          </p>
        </div>
      </div>
    </footer>
  )
}
