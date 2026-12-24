import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { deleteRow, saveRow, setPublished, slugify, type Batch } from '@/lib/api'
import { Btn, Card, Checkbox, errMsg, Notice, PublishedBadge, TextArea, TextInput } from './ui'

interface Draft {
  id?: string
  name: string
  slug: string
  year: string
  summary: string
  venue: string
  start_date: string
  end_date: string
  published: boolean
}

const blank = (): Draft => ({ name: '', slug: '', year: String(new Date().getFullYear()), summary: '', venue: '', start_date: '', end_date: '', published: true })

export default function BatchesPanel({ batches, reload }: { batches: Batch[]; reload: () => void }) {
  const [draft, setDraft] = useState<Draft | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)

  const edit = (b: Batch) => {
    setSlugTouched(true)
    setDraft({
      id: b.id,
      name: b.name,
      slug: b.slug,
      year: String(b.year),
      summary: b.summary ?? '',
      venue: b.venue ?? '',
      start_date: b.start_date ?? '',
      end_date: b.end_date ?? '',
      published: b.published,
    })
    setMsg(null)
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    setBusy(true)
    setMsg(null)
    try {
      await saveRow('batches', {
        id: draft.id,
        name: draft.name.trim(),
        slug: slugify(draft.slug || draft.name),
        year: Number(draft.year),
        summary: draft.summary.trim() || null,
        venue: draft.venue.trim() || null,
        start_date: draft.start_date || null,
        end_date: draft.end_date || null,
        published: draft.published,
      })
      setDraft(null)
      reload()
      setMsg({ kind: 'success', text: 'Batch saved.' })
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err).includes('duplicate') ? 'Another batch already uses that URL name (slug).' : errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (b: Batch) => {
    if (!window.confirm(`Delete "${b.name}" and ALL its materials and alumni entries? This cannot be undone.\n\n(Uploaded files stay in storage; remove them from the Materials tab first if you want them gone.)`)) return
    try {
      await deleteRow('batches', b.id)
      reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  const toggle = async (b: Batch) => {
    try {
      await setPublished('batches', b.id, !b.published)
      reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  return (
    <div className="space-y-6">
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}

      {draft ? (
        <Card title={draft.id ? 'Edit batch' : 'New batch'}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <TextInput
              label="Batch name"
              required
              placeholder="Cohort 2"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value, slug: slugTouched ? draft.slug : slugify(e.target.value) })}
            />
            <TextInput label="Year" required type="number" min={2020} max={2100} value={draft.year} onChange={(e) => setDraft({ ...draft, year: e.target.value })} />
            <TextInput
              label="URL name"
              required
              hint="Used in the web address: /materials/this-name"
              value={draft.slug}
              onChange={(e) => {
                setSlugTouched(true)
                setDraft({ ...draft, slug: slugify(e.target.value) })
              }}
            />
            <TextInput label="Venue" placeholder="Kotebe University STEM Center" value={draft.venue} onChange={(e) => setDraft({ ...draft, venue: e.target.value })} />
            <TextInput label="Start date" type="date" value={draft.start_date} onChange={(e) => setDraft({ ...draft, start_date: e.target.value })} />
            <TextInput label="End date" type="date" value={draft.end_date} onChange={(e) => setDraft({ ...draft, end_date: e.target.value })} />
            <TextArea className="sm:col-span-2" label="Short summary" value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
            <div className="sm:col-span-2">
              <Checkbox
                label="Show this batch on the public website"
                hint="Its materials and alumni are only visible while the batch is public."
                checked={draft.published}
                onChange={(v) => setDraft({ ...draft, published: v })}
              />
            </div>
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <Btn type="submit" loading={busy}>
                Save batch
              </Btn>
              <Btn type="button" tone="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Btn>
            </div>
          </form>
        </Card>
      ) : (
        <Card
          title="Batches"
          action={
            <Btn
              onClick={() => {
                setSlugTouched(false)
                setDraft(blank())
                setMsg(null)
              }}
            >
              <Plus className="h-4 w-4" /> New batch
            </Btn>
          }
        >
          {batches.length === 0 ? (
            <p className="text-sm text-neutral-500">No batches yet. Create one — then add its course materials and alumni.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {batches.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-neutral-900 dark:text-white">
                      {b.name} <span className="font-normal text-neutral-500">· {b.year}</span>
                    </p>
                    <p className="truncate text-xs text-neutral-500">/materials/{b.slug}</p>
                  </div>
                  <PublishedBadge published={b.published} onToggle={() => toggle(b)} />
                  <Btn tone="ghost" onClick={() => edit(b)} aria-label={`Edit ${b.name}`}>
                    <Pencil className="h-4 w-4" /> Edit
                  </Btn>
                  <Btn tone="danger" onClick={() => remove(b)} aria-label={`Delete ${b.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </Btn>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  )
}
