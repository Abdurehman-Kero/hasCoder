import { useState } from 'react'
import { Handshake, Mic2, Presentation, UserCog, UsersRound } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Button from '@/components/ui/Button'
import CTABanner from '@/components/ui/CTABanner'
import { roles, staff as staticStaff } from '@/data/team'
import { BUCKET_PHOTOS, fetchBatches, fetchStaff, publicUrl, safeUrl, staffGroupTitle, staffRoles } from '@/lib/api'
import { hasBackend } from '@/lib/supabase'
import { useLoad } from '@/hooks/useLoad'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/cn'

const roleIcons = [Presentation, UsersRound, UserCog, Mic2]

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
  role: string
  affiliation?: string
  photo?: string
  link?: string
}
interface Group {
  title: string
  members: Person[]
}
interface StaffSet {
  key: string
  tab: string
  title: string
  groups: Group[]
}

/** Staff per batch: from the admin panel when connected, plus anything left in src/data/team.ts. */
function useStaffSets() {
  return useLoad(async (): Promise<StaffSet[]> => {
    const sets: StaffSet[] = []
    if (hasBackend) {
      const [batches, rows] = await Promise.all([fetchBatches(true), fetchStaff(null, true)])
      for (const b of batches) {
        const groups = staffRoles
          .map((role) => ({
            title: staffGroupTitle[role],
            members: rows
              .filter((r) => r.batch_id === b.id && r.role === role)
              .map((r) => ({
                key: r.id,
                name: r.full_name,
                role: r.role,
                affiliation: r.affiliation ?? undefined,
                photo: r.photo_path ? publicUrl(BUCKET_PHOTOS, r.photo_path) : undefined,
                link: safeUrl(r.link_url) ?? undefined,
              })),
          }))
          .filter((g) => g.members.length)
        if (groups.length) sets.push({ key: b.id, tab: String(b.year), title: `${b.year} Staff · ${b.name}`, groups })
      }
    }
    for (const y of staticStaff) {
      const groups = y.groups
        .filter((g) => g.members.length)
        .map((g) => ({ title: g.title, members: g.members.map((m) => ({ key: m.name, name: m.name, role: m.role, affiliation: m.affiliation, photo: m.photo, link: m.link })) }))
      if (groups.length && !sets.some((x) => x.tab === String(y.year))) sets.push({ key: `static-${y.year}`, tab: String(y.year), title: `${y.year} Staff · ${y.label}`, groups })
    }
    return sets
  }, [])
}

function StaffDirectory() {
  const { data, loading } = useStaffSets()
  const [picked, setPicked] = useState<string | null>(null)
  const sets = data ?? []
  const current = sets.find((x) => x.key === picked) ?? sets[0]

  return (
    <section className="bg-neutral-50 py-20 md:py-28 dark:bg-dark-surface">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title={current ? current.title : `${site.cohort1.year} Staff · ${site.cohort1.label}`}
          subtitle="Instructors, teaching assistants and organizers for each cohort."
        />

        {loading ? (
          <p className="py-10 text-center text-neutral-500" role="status">
            Loading…
          </p>
        ) : !current ? (
          <ScrollReveal>
            <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-neutral-300 bg-white p-8 text-center sm:p-12 dark:border-neutral-700 dark:bg-dark-card">
              <div className="gradient-gold mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl text-neutral-900">
                <UsersRound className="h-8 w-8" />
              </div>
              <h3 className="mb-3 font-heading text-2xl font-bold text-neutral-900 dark:text-white">Team profiles coming soon</h3>
              <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
                We’re preparing photos and short bios for our Cohort 1 instructors and organizers. Meanwhile, you can reach us through
                Telegram <strong>@{site.telegramHandle}</strong> or by email.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <>
            {sets.length > 1 && (
              <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Choose a year">
                {sets.map((s) => (
                  <button
                    key={s.key}
                    role="tab"
                    aria-selected={current.key === s.key}
                    onClick={() => setPicked(s.key)}
                    className={cn(
                      'cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-semibold transition',
                      current.key === s.key ? 'border-primary bg-primary text-white shadow-lg' : 'border-neutral-200 text-neutral-600 hover:border-primary dark:border-neutral-700 dark:text-neutral-300',
                    )}
                  >
                    {s.tab}
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-14">
              {current.groups.map((g) => (
                <div key={g.title}>
                  <h3 className="mb-6 border-b border-neutral-200 pb-3 font-heading text-2xl font-bold text-neutral-900 dark:border-neutral-800 dark:text-white">{g.title}</h3>
                  <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                    {g.members.map((m, i) => (
                      <ScrollReveal key={m.key} delay={Math.min(i * 0.05, 0.3)}>
                        <a {...(m.link ? { href: m.link, target: '_blank', rel: 'noopener noreferrer' } : {})} className="group block text-center">
                          {m.photo ? (
                            <img src={m.photo} alt={m.name} loading="lazy" className="mx-auto mb-3 aspect-square w-full max-w-[170px] rounded-2xl object-cover shadow-sm transition group-hover:shadow-lg" />
                          ) : (
                            <div className="gradient-primary mx-auto mb-3 flex aspect-square w-full max-w-[170px] items-center justify-center rounded-2xl font-heading text-4xl font-bold text-white">
                              {initials(m.name)}
                            </div>
                          )}
                          <p className="font-heading font-bold text-neutral-900 group-hover:text-primary dark:text-white">{m.name}</p>
                          <p className="text-sm text-primary dark:text-primary-light">{m.role}</p>
                          {m.affiliation && <p className="text-sm text-neutral-500">{m.affiliation}</p>}
                        </a>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default function Team() {
  usePageMeta('Team', 'Meet the students — AddisCoder graduates — who plan, teach and run HAS Coders.')

  return (
    <>
      <PageHero
        title="Meet the Team"
        description="The students who plan, teach and run HAS Coders — learners just like you, a few steps further along."
        image="/images/class-teaching.webp"
        imagePosition="center 40%"
        badge="AddisCoder graduates · Volunteers"
      />

      <section className="bg-white py-20 md:py-28 dark:bg-dark-bg">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Who Makes HAS Coders Happen" subtitle="Four roles, one shared goal: help the next student get unstuck." />
          <div className="grid gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((r, i) => {
              const Icon = roleIcons[i]
              return (
                <ScrollReveal key={r.title} delay={i * 0.1}>
                  <div className="h-full rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-dark-card">
                    <div className="gradient-primary mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-heading text-lg font-bold text-neutral-900 dark:text-white">{r.title}</h3>
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{r.text}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      <StaffDirectory />

      <section className="bg-white py-20 md:py-24 dark:bg-dark-bg">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading title="Our Partners" subtitle="Organizations that make our classes possible." />
          {site.partners.map((p) => (
            <ScrollReveal key={p.name}>
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-neutral-100 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left dark:border-neutral-800 dark:bg-dark-card">
                <div className="gradient-gold flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-neutral-900">
                  <Handshake className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 dark:text-white">{p.name}</h3>
                  <p className="mb-1 text-sm font-semibold text-primary dark:text-primary-light">{p.role}</p>
                  <p className="text-neutral-600 dark:text-neutral-400">{p.blurb}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
          <div className="mt-10 text-center">
            <Button variant="outline" to="/support">
              Become a partner
            </Button>
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to teach with us?"
        subtitle="We are looking for AddisCoder alumni, strong programmers and enthusiastic helpers for the next cohort."
        primaryLabel="Volunteer to Teach"
        primaryTo="/get-involved#volunteer"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
