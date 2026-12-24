import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, CheckCircle2, Code, Download, ExternalLink, FileText, FolderOpen, Link2, ListChecks, MapPin, Paperclip, PlayCircle, Presentation } from 'lucide-react'
import type { ComponentType } from 'react'
import PageHero from '@/components/ui/PageHero'
import ScrollReveal from '@/components/ui/ScrollReveal'
import CTABanner from '@/components/ui/CTABanner'
import Button from '@/components/ui/Button'
import { BUCKET_MATERIALS, fetchBatches, fetchMaterials, kindLabels, kinds, publicUrl, type Batch, type Material, type MaterialKind } from '@/lib/api'
import { hasBackend } from '@/lib/supabase'
import { useLoad } from '@/hooks/useLoad'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'
import { site } from '@/config/site'

const kindIcon: Record<MaterialKind, ComponentType<{ className?: string }>> = {
  slides: Presentation,
  notes: FileText,
  'problem-set': ListChecks,
  solution: CheckCircle2,
  video: PlayCircle,
  code: Code,
  link: Link2,
  other: Paperclip,
}

export function formatDates(b: Pick<Batch, 'start_date' | 'end_date'>) {
  const f = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  if (b.start_date && b.end_date) return `${f(b.start_date)} – ${f(b.end_date)}`
  if (b.start_date) return `Started ${f(b.start_date)}`
  return null
}

function MaterialRow({ m }: { m: Material }) {
  const Icon = kindIcon[m.kind] ?? Paperclip
  const isFile = Boolean(m.file_path)
  const href = isFile ? publicUrl(BUCKET_MATERIALS, m.file_path!) : (m.external_url ?? '#')
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...(isFile ? { download: m.file_name ?? true } : {})}
        className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg sm:p-5 dark:border-neutral-800 dark:bg-dark-card"
      >
        <span className="gradient-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
          <Icon className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-neutral-900 dark:text-white">{m.title}</span>
          {m.description && <span className="mt-0.5 block text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{m.description}</span>}
          <span className="mt-2 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-primary uppercase dark:text-primary-light">
            {kindLabels[m.kind]}
          </span>
        </span>
        <span className="mt-1 shrink-0 text-primary transition group-hover:translate-x-0.5 dark:text-primary-light" aria-hidden>
          {isFile ? <Download className="h-5 w-5" /> : <ExternalLink className="h-5 w-5" />}
        </span>
      </a>
    </li>
  )
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-neutral-300 bg-white p-8 text-center sm:p-12 dark:border-neutral-700 dark:bg-dark-card">
      <div className="gradient-gold mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-neutral-900">
        <FolderOpen className="h-8 w-8" />
      </div>
      <h3 className="mb-3 font-heading text-2xl font-bold text-neutral-900 dark:text-white">{title}</h3>
      <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="primary" to="/syllabus">
          See the syllabus
        </Button>
        <Button variant="outline" href={`mailto:${site.email}?subject=${encodeURIComponent('Course materials')}`}>
          Ask us
        </Button>
      </div>
    </div>
  )
}

export default function Materials() {
  usePageMeta('Course Materials', 'Free, public course materials for every HAS Coders batch — slides, notes, problem sets and code you can download.')
  const { batchSlug } = useParams()
  const navigate = useNavigate()
  const [kind, setKind] = useState<MaterialKind | 'all'>('all')

  const batches = useLoad(() => (hasBackend ? fetchBatches(true) : Promise.resolve([] as Batch[])), [])
  const list = batches.data ?? []
  const batch = list.find((b) => b.slug === batchSlug) ?? list[0]

  const mats = useLoad(() => (batch ? fetchMaterials(batch.id, true) : Promise.resolve([] as Material[])), [batch?.id])
  const all = mats.data ?? []
  const shown = useMemo(() => (kind === 'all' ? all : all.filter((m) => m.kind === kind)), [all, kind])
  const presentKinds = useMemo(() => kinds.filter((k) => all.some((m) => m.kind === k)), [all])

  // group by day (null = general resources)
  const groups = useMemo(() => {
    const map = new Map<number | null, Material[]>()
    for (const m of shown) map.set(m.day, [...(map.get(m.day) ?? []), m])
    return [...map.entries()].sort(([a], [b]) => (a === null ? 1 : b === null ? -1 : a - b))
  }, [shown])

  const loading = batches.loading || (Boolean(batch) && mats.loading)
  const error = batches.error ?? mats.error

  return (
    <>
      <PageHero
        title="Course Materials"
        description="Everything we teach, free for everyone — organised by batch. Download the slides, notes and problem sets and learn at your own pace."
        image="/images/class-lab.webp"
        imagePosition="center 40%"
        badge="Open to all · Free forever"
      />

      <section className="bg-white py-14 md:py-20 dark:bg-dark-bg">
        <div className="mx-auto max-w-5xl px-4">
          {!hasBackend ? (
            <Empty title="Materials are being prepared" text="Our teaching team is putting the first batch’s slides, notes and problem sets online. Check back soon — they will all be free to download." />
          ) : error ? (
            <Empty title="We couldn’t load the materials" text="Something went wrong on our side. Please refresh the page, or email us and we will send you what you need." />
          ) : loading && !batch ? (
            <p className="py-20 text-center text-neutral-500" role="status">
              Loading…
            </p>
          ) : !batch ? (
            <Empty title="Materials are coming soon" text="The first batch’s slides, notes and problem sets are being uploaded. They will appear here and stay free for everyone." />
          ) : (
            <>
              {/* batch switcher (AddisCoder: one materials page per year) */}
              <div className="mb-8 flex flex-wrap items-center justify-center gap-3" role="tablist" aria-label="Choose a batch">
                {list.map((b) => (
                  <button
                    key={b.id}
                    role="tab"
                    aria-selected={b.id === batch.id}
                    onClick={() => {
                      setKind('all')
                      navigate(`/materials/${b.slug}`)
                    }}
                    className={cn(
                      'cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-semibold transition',
                      b.id === batch.id
                        ? 'border-primary bg-primary text-white shadow-lg'
                        : 'border-neutral-200 text-neutral-600 hover:border-primary hover:text-primary dark:border-neutral-700 dark:text-neutral-300',
                    )}
                  >
                    {b.name} · {b.year}
                  </button>
                ))}
              </div>

              <ScrollReveal key={batch.id}>
                <div className="mb-8 rounded-3xl border border-neutral-100 bg-neutral-50 p-6 sm:p-8 dark:border-neutral-800 dark:bg-dark-card">
                  <h2 className="mb-2 font-heading text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-white">
                    {batch.name} <span className="text-primary dark:text-primary-light">· {batch.year}</span>
                  </h2>
                  {batch.summary && <p className="mb-4 leading-relaxed text-neutral-600 dark:text-neutral-400">{batch.summary}</p>}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                    {formatDates(batch) && (
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-primary dark:text-primary-light" /> {formatDates(batch)}
                      </span>
                    )}
                    {batch.venue && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary dark:text-primary-light" /> {batch.venue}
                      </span>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              {presentKinds.length > 1 && (
                <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter by type">
                  {(['all', ...presentKinds] as const).map((k) => (
                    <button
                      key={k}
                      onClick={() => setKind(k)}
                      aria-pressed={kind === k}
                      className={cn(
                        'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                        kind === k ? 'border-primary bg-primary text-white' : 'border-neutral-200 text-neutral-600 hover:border-primary dark:border-neutral-700 dark:text-neutral-300',
                      )}
                    >
                      {k === 'all' ? 'All' : kindLabels[k]}
                    </button>
                  ))}
                </div>
              )}

              {mats.loading ? (
                <p className="py-12 text-center text-neutral-500" role="status">
                  Loading materials…
                </p>
              ) : groups.length === 0 ? (
                <Empty title="Nothing here yet" text={`Materials for ${batch.name} are being uploaded. Check back soon.`} />
              ) : (
                <div className="space-y-10">
                  {groups.map(([day, items]) => (
                    <section key={day ?? 'general'} aria-labelledby={`d-${day ?? 'g'}`}>
                      <h3 id={`d-${day ?? 'g'}`} className="mb-4 flex items-center gap-3 font-heading text-xl font-bold text-neutral-900 dark:text-white">
                        <span className="gradient-gold rounded-lg px-2.5 py-1 text-sm text-neutral-900">{day === null ? 'General' : `Day ${day}`}</span>
                        <span className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
                      </h3>
                      <ul className="grid gap-3 md:grid-cols-2">
                        {items.map((m) => (
                          <MaterialRow key={m.id} m={m} />
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CTABanner
        title="Want to learn it in person?"
        subtitle="Our bootcamp is free for high-school students in Addis Ababa. Join the list for Summer 2027."
        primaryLabel="Join the 2027 List"
        primaryTo="/apply"
        secondaryLabel="Syllabus"
        secondaryTo="/syllabus"
      />
    </>
  )
}
