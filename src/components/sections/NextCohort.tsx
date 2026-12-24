import { CalendarDays, Send } from 'lucide-react'
import Countdown from '@/components/ui/Countdown'
import Button from '@/components/ui/Button'
import ScrollReveal from '@/components/ui/ScrollReveal'
import FormStatus from '@/components/ui/FormStatus'
import { Honeypot } from '@/components/ui/Field'
import { useSubmit } from '@/hooks/useSubmit'
import { site } from '@/config/site'

/** "Countdown to summer" block from ETKNOCS: live countdown once a date is set, otherwise a notify-me card. */
export default function NextCohort() {
  const { status, result, onSubmit } = useSubmit('next-cohort-notify', `Notify me — ${site.nextCohort.label} cohort`)
  const { label, startDate, status: statusText } = site.nextCohort

  return (
    <section className="ethiopian-pattern bg-white py-12 sm:py-16 md:py-24 dark:bg-dark-bg">
      <div className="mx-auto max-w-5xl px-4">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-neutral-100 bg-white p-5 shadow-lg sm:p-8 md:p-10 dark:border-neutral-800 dark:bg-dark-card">
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-secondary/15 blur-2xl" />
            <div className="relative grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2">
              <div className="min-w-0">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase dark:text-primary-light">
                  <CalendarDays className="h-3.5 w-3.5" /> Next cohort
                </span>
                <h2 className="mb-3 font-heading text-2xl font-bold text-neutral-900 sm:text-3xl md:text-4xl dark:text-white">{label}</h2>
                {startDate ? (
                  <>
                    <p className="mb-5 text-neutral-600 dark:text-neutral-400">The next HAS Coders bootcamp starts in</p>
                    <Countdown to={startDate} />
                  </>
                ) : (
                  <p className="text-base text-neutral-600 sm:text-lg dark:text-neutral-400">
                    HAS Coders is back next summer. <strong className="text-neutral-900 dark:text-white">{statusText}</strong> — leave your
                    email and we’ll tell you the moment applications open.
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <form onSubmit={onSubmit} className="relative">
                  <Honeypot />
                  <label htmlFor="notify-email" className="mb-1.5 block text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                    Email me when applications open
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="notify-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full min-w-0 flex-1 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none dark:border-neutral-700 dark:bg-dark-surface dark:text-white"
                    />
                    <Button type="submit" variant="primary" size="md" className="w-full shrink-0 sm:w-auto">
                      <Send className="h-4 w-4" /> Notify me
                    </Button>
                  </div>
                  <FormStatus status={status} result={result} doneText="Done — we’ll email you when the next cohort opens." />
                </form>
                <p className="mt-5 text-sm text-neutral-500">
                  Prefer Telegram? Message{' '}
                  <a className="font-semibold text-primary hover:underline dark:text-primary-light" href={site.telegramUrl} target="_blank" rel="noopener noreferrer">
                    @{site.telegramHandle}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
