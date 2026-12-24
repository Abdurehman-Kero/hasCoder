import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CTABanner from '@/components/ui/CTABanner'
import { posts } from '@/data/updates'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Updates() {
  usePageMeta('Updates', 'News, announcements and recaps from HAS Coders — the free student-led Python bootcamp in Addis Ababa.')
  const [featured, ...rest] = posts
  return (
    <>
      <PageHero
        title="Updates & Stories"
        description="Announcements, class recaps and news from the HAS Coders community."
        image="/images/class-hands-on.webp"
        imagePosition="center 50%"
        badge="Blog"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <ScrollReveal>
            <Link
              to={`/updates/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm transition hover:shadow-xl lg:grid-cols-2 dark:border-neutral-800 dark:bg-dark-card"
            >
              <div className="aspect-[16/10] overflow-hidden lg:aspect-auto">
                <img src={featured.image} alt={featured.imageAlt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-neutral-950">{featured.tag}</span>
                  <span className="inline-flex items-center gap-1.5 text-neutral-500">
                    <CalendarDays className="h-4 w-4" /> {featured.dateLabel}
                  </span>
                </div>
                <h2 className="mb-3 font-heading text-2xl font-semibold text-navy sm:text-3xl dark:text-white">{featured.title}</h2>
                <p className="mb-5 leading-relaxed text-neutral-600 dark:text-neutral-400">{featured.excerpt}</p>
                <span className="inline-flex items-center gap-2 font-semibold text-primary dark:text-primary-light">
                  Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </ScrollReveal>

          {rest.length > 0 && (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p, i) => (
                <ScrollReveal key={p.slug} delay={i * 0.1}>
                  <motion.div whileHover={{ y: -6 }} className="h-full">
                    <Link
                      to={`/updates/${p.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition hover:shadow-xl dark:border-neutral-800 dark:bg-dark-card"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img src={p.image} alt={p.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-3 flex items-center gap-3 text-xs">
                          <span className="rounded-full bg-secondary px-2.5 py-0.5 font-semibold text-neutral-950">{p.tag}</span>
                          <span className="text-neutral-500">{p.dateLabel}</span>
                        </div>
                        <h3 className="mb-2 font-heading text-lg font-semibold text-navy dark:text-white">{p.title}</h3>
                        <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.excerpt}</p>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light">
                          Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner
        title="Never miss an update"
        subtitle="Follow us on Telegram or leave your email at the bottom of the page — we’ll tell you when the next cohort opens."
        primaryLabel="Join us on Telegram"
        primaryHref={site.telegramUrl}
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
