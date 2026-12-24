import { ArrowRight, GraduationCap, Presentation, Repeat2, Rocket } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import Roots from '@/components/sections/Roots'
import { alumni as staticAlumni } from '@/data/alumni'
import { BUCKET_PHOTOS, fetchAlumni, fetchBatches, publicUrl } from '@/lib/api'
import { hasBackend } from '@/lib/supabase'
import { useLoad } from '@/hooks/useLoad'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

const cycle = [
  { icon: GraduationCap, title: 'Learn', text: 'Join a cohort and learn Python and problem-solving from students just ahead of you.' },
  { icon: Rocket, title: 'Grow', text: 'Keep practising, enter contests, explore new areas of computer science.' },
  { icon: Presentation, title: 'Teach', text: 'Come back as a teaching assistant or instructor and pass it on to the next cohort.' },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
}

interface Person {
  key: string
  name: string
  hometown: string
  school?: string
  photo?: string
  info: string
}
interface Group {
  key: string
  title: string
  subtitle?: string
  people: Person[]
}

function Avatar({ a }: { a: Person }) {
  return a.photo ? (
    <img src={a.photo} alt={a.name} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
  ) : (
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 font-heading font-bold text-primary">{initials(a.name)}</span>
  )
}

/** Past students grouped by batch: from the admin panel when connected, else from src/data/alumni.ts. */
function useGroups() {
  const q = useLoad(async (): Promise<Group[]> => {
    const groups: Group[] = []
    if (hasBackend) {
      const [batches, rows] = await Promise.all([fetchBatches(true), fetchAlumni(null, true)])
      for (const b of batches) {
        const people = rows
          .filter((r) => r.batch_id === b.id)
          .map((r) => ({
            key: r.id,
            name: r.full_name,
            hometown: r.hometown ?? '',
            school: r.school ?? undefined,
            photo: r.photo_path ? publicUrl(BUCKET_PHOTOS, r.photo_path) : undefined,
            info: r.info ?? '',
          }))
        if (people.length) groups.push({ key: b.id, title: `${b.name} · ${b.year}`, subtitle: b.summary ?? undefined, people })
      }
    }
    const byCohort = new Map<number, Person[]>()
    for (const a of staticAlumni) byCohort.set(a.cohort, [...(byCohort.get(a.cohort) ?? []), { key: a.name, name: a.name, hometown: a.hometown, school: a.school, photo: a.photo, info: a.info }])
    for (const [n, people] of byCohort) groups.push({ key: `static-${n}`, title: `Cohort ${n}`, people })
    return groups
  }, [])
  return q
}

function AlumniDirectory() {
  const { data, loading } = useGroups()
  const groups = data ?? []
  return (
    <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
      <div className="mx-auto max-w-6xl px-4">
        {loading ? (
          <p className="py-10 text-center text-neutral-500" role="status">
            Loading…
          </p>
        ) : groups.length === 0 ? (
          <>
            <SectionHeading title={`Cohort 1 · ${site.cohort1.year}`} subtitle="Our first graduating class, from the Kotebe University STEM Center." />
            <ScrollReveal>
              <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-neutral-300 bg-white p-8 text-center sm:p-12 dark:border-neutral-700 dark:bg-dark-card">
                <div className="gradient-gold mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-neutral-900">
                  <Repeat2 className="h-8 w-8" />
                </div>
                <h3 className="mb-3 font-heading text-2xl font-bold text-neutral-900 dark:text-white">Alumni stories are on the way</h3>
                <p className="mb-6 leading-relaxed text-neutral-600 dark:text-neutral-400">
                  We are collecting stories from our first cohort — where they are from, what they built and what they plan to do next. Are
                  you a Cohort 1 graduate? We would love to feature you.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="primary" href={`mailto:${site.email}?subject=${encodeURIComponent('HAS Coders alumni story')}`}>
                    Share your story
                  </Button>
                  <Button variant="outline" to="/updates">
                    Read the updates
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </>
        ) : (
          <div className="space-y-16">
            {groups.map((g) => (
              <div key={g.key}>
                <SectionHeading title={g.title} subtitle={g.subtitle} />
                {/* AddisCoder-style table on desktop: Year · Student · Hometown · Info */}
                <div className="hidden overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm md:block dark:border-neutral-800 dark:bg-dark-card">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-primary text-white">
                      <tr>
                        {['Student', 'Hometown', 'Info'].map((h) => (
                          <th key={h} className="px-5 py-3 font-heading font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                      {g.people.map((a) => (
                        <tr key={a.key} className="align-top">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <Avatar a={a} />
                              <span className="font-semibold text-neutral-900 dark:text-white">{a.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-neutral-600 dark:text-neutral-400">{a.hometown}</td>
                          <td className="px-5 py-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {a.school && <strong className="text-neutral-900 dark:text-white">{a.school}. </strong>}
                            {a.info}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* cards on mobile */}
                <div className="space-y-4 md:hidden">
                  {g.people.map((a) => (
                    <div key={a.key} className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                      <div className="mb-3 flex items-center gap-3">
                        <Avatar a={a} />
                        <div className="min-w-0">
                          <p className="font-semibold text-neutral-900 dark:text-white">{a.name}</p>
                          {a.hometown && <p className="text-xs text-neutral-500">{a.hometown}</p>}
                        </div>
                      </div>
                      {(a.school || a.info) && (
                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {a.school && <strong className="text-neutral-900 dark:text-white">{a.school}. </strong>}
                          {a.info}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default function Alumni() {
  usePageMeta('Alumni', 'Meet the graduates of HAS Coders — students who learned Python and problem-solving and are paying it forward.')
  return (
    <>
      <PageHero
        title="Our Alumni"
        description="Every HAS Coders graduate joins a growing community of young programmers who learn, grow and give back."
        image="/images/class-hands-on.webp"
        imagePosition="center 50%"
        badge={`Cohort 1 · ${site.cohort1.year}`}
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            title="From Students to Teachers"
            subtitle="HAS Coders itself was started by AddisCoder graduates — and we want the same cycle to continue with every cohort."
          />
          <div className="grid gap-8 pt-2 md:grid-cols-3">
            {cycle.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.15}>
                <div className="relative h-full rounded-2xl border border-neutral-100 bg-white p-8 text-center shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                  <div className="gradient-primary mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-white">
                    <c.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-bold text-neutral-900 dark:text-white">{c.title}</h3>
                  <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{c.text}</p>
                  {i < cycle.length - 1 && <ArrowRight className="absolute top-1/2 -right-6 hidden h-8 w-8 -translate-y-1/2 text-secondary md:block" />}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AlumniDirectory />

      <Roots />
      <CTABanner
        title="Join the next generation of HAS Coders"
        subtitle="Apply for Summer 2027 — and one day, come back to teach."
        primaryLabel="Apply as a Student"
        primaryTo="/apply"
        secondaryLabel="Volunteer to Teach"
        secondaryTo="/get-involved"
      />
    </>
  )
}
