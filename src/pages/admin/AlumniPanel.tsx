import { useState } from 'react'
import { Pencil, Plus, Trash2, User } from 'lucide-react'
import { BUCKET_PHOTOS, deleteRow, fetchAlumni, publicUrl, removeFile, saveRow, setPublished, uploadFile, type AlumniRow, type Batch } from '@/lib/api'
import { useLoad } from '@/hooks/useLoad'
import { Btn, Card, Checkbox, control, errMsg, Field, Notice, PublishedBadge, SelectInput, TextArea, TextInput } from './ui'

const MAX_MB = 5

interface Draft {
  id?: string
  full_name: string
  hometown: string
  school: string
  info: string
  sort_order: string
  published: boolean
  photo_path: string | null
  consent: boolean
}

const blank = (): Draft => ({ full_name: '', hometown: '', school: '', info: '', sort_order: '0', published: true, photo_path: null, consent: false })

export default function AlumniPanel({ batches }: { batches: Batch[] }) {
  const [batchId, setBatchId] = useState(batches[0]?.id ?? '')
  const batch = batches.find((b) => b.id === batchId) ?? batches[0]
  const list = useLoad(() => (batch ? fetchAlumni(batch.id, false) : Promise.resolve([] as AlumniRow[])), [batch?.id])

  const [draft, setDraft] = useState<Draft | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [removePhoto, setRemovePhoto] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)

  if (!batch) return <Notice kind="info">Create a batch first (Batches tab), then you can add its students here.</Notice>

  const edit = (a: AlumniRow) => {
    setPhoto(null)
    setRemovePhoto(false)
    setMsg(null)
    setDraft({
      id: a.id,
      full_name: a.full_name,
      hometown: a.hometown ?? '',
      school: a.school ?? '',
      info: a.info ?? '',
      sort_order: String(a.sort_order),
      published: a.published,
      photo_path: a.photo_path,
      consent: true, // already on file when it was first added
    })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    setMsg(null)
    if (photo && photo.size > MAX_MB * 1024 * 1024) return setMsg({ kind: 'error', text: `Photo is larger than ${MAX_MB} MB.` })
    if (photo && !photo.type.startsWith('image/')) return setMsg({ kind: 'error', text: 'Please choose an image file.' })
    if (draft.published && !draft.consent) return setMsg({ kind: 'error', text: 'Please confirm you have permission before making a student public.' })

    setBusy(true)
    let newPath: string | null = null
    try {
      let photo_path = removePhoto ? null : draft.photo_path
      if (photo) {
        newPath = await uploadFile(BUCKET_PHOTOS, batch.slug, photo)
        photo_path = newPath
      }
      await saveRow('alumni', {
        id: draft.id,
        batch_id: batch.id,
        full_name: draft.full_name.trim(),
        hometown: draft.hometown.trim() || null,
        school: draft.school.trim() || null,
        info: draft.info.trim() || null,
        photo_path,
        sort_order: Number(draft.sort_order) || 0,
        published: draft.published,
      })
      if (draft.photo_path && photo_path !== draft.photo_path) await removeFile(BUCKET_PHOTOS, draft.photo_path)
      setDraft(null)
      list.reload()
      setMsg({ kind: 'success', text: 'Student saved.' })
    } catch (err) {
      if (newPath) await removeFile(BUCKET_PHOTOS, newPath)
      setMsg({ kind: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (a: AlumniRow) => {
    if (!window.confirm(`Remove ${a.full_name} from ${batch.name}?`)) return
    try {
      await deleteRow('alumni', a.id)
      await removeFile(BUCKET_PHOTOS, a.photo_path)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  const toggle = async (a: AlumniRow) => {
    try {
      await setPublished('alumni', a.id, !a.published)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  const items = list.data ?? []

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <SelectInput
          label="Batch"
          value={batch.id}
          onChange={(e) => {
            setBatchId(e.target.value)
            setDraft(null)
          }}
        >
          {batches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name} · {b.year}
              {b.published ? '' : ' (hidden)'}
            </option>
          ))}
        </SelectInput>
      </div>

      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {list.error && <Notice kind="error">{list.error}</Notice>}

      {draft ? (
        <Card title={draft.id ? 'Edit student' : `Add student to ${batch.name}`}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Full name" required value={draft.full_name} onChange={(e) => setDraft({ ...draft, full_name: e.target.value })} />
            <TextInput label="Hometown" placeholder="Addis Ababa" value={draft.hometown} onChange={(e) => setDraft({ ...draft, hometown: e.target.value })} />
            <TextInput className="sm:col-span-2" label="School" value={draft.school} onChange={(e) => setDraft({ ...draft, school: e.target.value })} />
            <TextArea className="sm:col-span-2" label="Info / story" hint="What they built, what they are doing now, what they plan next." value={draft.info} onChange={(e) => setDraft({ ...draft, info: e.target.value })} />

            <div className="sm:col-span-2">
              <Field label="Photo (optional)" hint={`JPG/PNG/WebP, up to ${MAX_MB} MB. A square head-and-shoulders photo works best.`}>
                <input type="file" accept="image/*" className={control} onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
              </Field>
              {draft.photo_path && !photo && (
                <div className="mt-3 flex items-center gap-3">
                  <img src={publicUrl(BUCKET_PHOTOS, draft.photo_path)} alt="" className="h-14 w-14 rounded-full object-cover" />
                  <Checkbox label="Remove current photo" checked={removePhoto} onChange={setRemovePhoto} />
                </div>
              )}
            </div>

            <TextInput label="Order" type="number" hint="Smaller numbers appear first; ties sort by name." value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })} />
            <div className="self-end pb-1">
              <Checkbox label="Public" hint="Untick to keep as a hidden draft." checked={draft.published} onChange={(v) => setDraft({ ...draft, published: v })} />
            </div>

            <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-4 sm:col-span-2">
              <Checkbox
                label="I have permission to show this student publicly"
                hint="Our students are minors. Get the student’s and a parent/guardian’s OK before publishing a name or photo."
                checked={draft.consent}
                onChange={(v) => setDraft({ ...draft, consent: v })}
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <Btn type="submit" loading={busy}>
                Save student
              </Btn>
              <Btn type="button" tone="ghost" onClick={() => setDraft(null)} disabled={busy}>
                Cancel
              </Btn>
            </div>
          </form>
        </Card>
      ) : (
        <Card
          title={`${batch.name} — students (${items.length})`}
          action={
            <Btn
              onClick={() => {
                setPhoto(null)
                setRemovePhoto(false)
                setMsg(null)
                setDraft(blank())
              }}
            >
              <Plus className="h-4 w-4" /> Add student
            </Btn>
          }
        >
          {list.loading ? (
            <p className="text-sm text-neutral-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-sm text-neutral-500">No students added for this batch yet.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {items.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
                  {a.photo_path ? (
                    <img src={publicUrl(BUCKET_PHOTOS, a.photo_path)} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <User className="h-5 w-5" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-neutral-900 dark:text-white">{a.full_name}</p>
                    <p className="truncate text-xs text-neutral-500">{[a.hometown, a.school].filter(Boolean).join(' · ')}</p>
                  </div>
                  <PublishedBadge published={a.published} onToggle={() => toggle(a)} />
                  <Btn tone="ghost" onClick={() => edit(a)} aria-label={`Edit ${a.full_name}`}>
                    <Pencil className="h-4 w-4" /> Edit
                  </Btn>
                  <Btn tone="danger" onClick={() => remove(a)} aria-label={`Delete ${a.full_name}`}>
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
