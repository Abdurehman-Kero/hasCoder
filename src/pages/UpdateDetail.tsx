import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Info, Link2, Mail } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CTABanner from '@/components/ui/CTABanner'
import { TelegramIcon } from '@/components/layout/icons'
import { posts, type Block } from '@/data/updates'
import { usePageMeta } from '@/hooks/usePageMeta'
import NotFound from './NotFound'

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case 'p':
      return (
        <p key={i} className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          {b.text}
        </p>
      )
    case 'h':
      return (
        <h2 key={i} className="pt-4 font-heading text-2xl font-bold text-neutral-900 dark:text-white">
          {b.text}
        </h2>
      )
    case 'list':
      return (
        <ul key={i} className="space-y-2.5">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 text-neutral-700 dark:text-neutral-300">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary dark:text-primary-light" />
              {it}
            </li>
          ))}
        </ul>
      )
    case 'facts':
      return (
        <dl key={i} className="grid gap-4 rounded-2xl bg-neutral-50 p-5 sm:grid-cols-2 dark:bg-dark-card">
          {b.items.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-bold tracking-wider text-neutral-500 uppercase">{f.label}</dt>
              <dd className="font-semibold text-neutral-900 dark:text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      )
    case 'note':
      return (
        <div key={i} className="flex gap-3 rounded-2xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-neutral-700 dark:text-neutral-200">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark dark:text-secondary" />
          <p>{b.text}</p>
        </div>
      )
  }
}

const shareBtn =
  'inline-flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm hover:border-primary hover:text-primary dark:border-neutral-700 dark:text-neutral-300'

export default function UpdateDetail() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  const [copied, setCopied] = useState(false)
  usePageMeta(post?.title, post?.excerpt)

  if (!post) return <NotFound />

  const url = typeof window !== 'undefined' ? window.location.href : ''
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — ignore */
    }
  }
  const more = posts.filter((p) => p.slug !== post.slug)

  return (
    <>
      <PageHero title={post.title} description={post.excerpt} image={post.image} imagePosition="center 50%" badge={`${post.tag} · ${post.dateLabel}`} />

      <article className="bg-white py-16 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-3xl px-4">
          <Link to="/updates" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline dark:text-primary-light">
            <ArrowLeft className="h-4 w-4" /> All updates
          </Link>

          <ScrollReveal>
            <figure className="mb-10 overflow-hidden rounded-3xl shadow-lg">
              <img src={post.image} alt={post.imageAlt} className="aspect-[16/9] w-full object-cover" />
            </figure>
            <p className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500">
              <CalendarDays className="h-4 w-4" /> {post.dateLabel}
            </p>
            <div className="space-y-5">{post.body.map(renderBlock)}</div>
          </ScrollReveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {post.hashtags.map((h) => (
              <span key={h} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:text-primary-light">
                {h}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">Share:</span>
            <button onClick={copy} className={shareBtn}>
              {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />} {copied ? 'Link copied' : 'Copy link'}
            </button>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={shareBtn}
            >
              <TelegramIcon className="h-4 w-4" /> Telegram
            </a>
            <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(url)}`} className={shareBtn}>
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-neutral-50 py-16 dark:bg-dark-surface">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="mb-6 font-heading text-2xl font-bold text-neutral-900 dark:text-white">More updates</h2>
            <div className="space-y-4">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  to={`/updates/${p.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition hover:shadow-lg dark:border-neutral-800 dark:bg-dark-card"
                >
                  <div>
                    <p className="text-xs text-neutral-500">
                      {p.tag} · {p.dateLabel}
                    </p>
                    <p className="font-heading font-bold text-neutral-900 dark:text-white">{p.title}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title="Be part of the story"
        subtitle="Join the next cohort, volunteer, or help us keep HAS Coders free."
        primaryLabel="Join the 2027 List"
        primaryTo="/apply"
        secondaryLabel="Get Involved"
        secondaryTo="/get-involved"
      />
    </>
  )
}
