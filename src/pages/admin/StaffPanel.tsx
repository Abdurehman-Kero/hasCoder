import { useState } from 'react'
import { Pencil, Plus, Trash2, User } from 'lucide-react'
import { BUCKET_PHOTOS, deleteRow, fetchStaff, publicUrl, removeFile, safeUrl, saveRow, setPublished, staffRoles, uploadFile, type Batch, type StaffRole, type StaffRow } from '@/lib/api'
import { useLoad } from '@/hooks/useLoad'
import { Btn, Card, Checkbox, control, errMsg, Field, Notice, PublishedBadge, SelectInput, TextInput } from './ui'

const MAX_MB = 5

interface Draft {
  id?: string
  full_name: string
  role: StaffRole
  affiliation: string
  link_url: string
  sort_order: string
  published: boolean
  photo_path: string | null
  consent: boolean
}

const blank = (): Draft => ({ full_name: '', role: 'Instructor', affiliation: '', link_url: '', sort_order: '0', published: true, photo_path: null, consent: false })

export default function StaffPanel({ batches }: { batches: Batch[] }) {
  const [batchId, setBatchId] = useState(batches[0]?.id ?? '')
  const batch = batches.find((b) => b.id === batchId) ?? batches[0]
  const list = useLoad(() => (batch ? fetchStaff(batch.id, false) : Promise.resolve([] as StaffRow[])), [batch?.id])

  const [draft, setDraft] = useState<Draft | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [removePhoto, setRemovePhoto] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)

  if (!batch) return <Notice kind="info">Create a batch first (Batches tab), then you can add its team here.</Notice>

  const edit = (r: StaffRow) => {
    setPhoto(null)
    setRemovePhoto(false)
    setMsg(null)
    setDraft({ id: r.id, full_name: r.full_name, role: r.role, affiliation: r.affiliation ?? '', link_url: r.link_url ?? '', sort_order: String(r.sort_order), published: r.published, photo_path: r.photo_path, consent: true })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    setMsg(null)
    const link = draft.link_url.trim()
    if (link && !safeUrl(link)) return setMsg({ kind: 'error', text: 'The profile link must start with http:// or https://' })
    if (photo && photo.size > MAX_MB * 1024 * 1024) return setMsg({ kind: 'error', text: `Photo is larger than ${MAX_MB} MB.` })
    if (photo && !photo.type.startsWith('image/')) return setMsg({ kind: 'error', text: 'Please choose an image file.' })
    if (draft.published && !draft.consent) return setMsg({ kind: 'error', text: 'Please confirm the person agreed to be shown publicly.' })

    setBusy(true)
    let newPath: string | null = null
    try {
      let photo_path = removePhoto ? null : draft.photo_path
      if (photo) {
        newPath = await uploadFile(BUCKET_PHOTOS, `team-${batch.slug}`, photo)
        photo_path = newPath
      }
      await saveRow('staff', {
        id: draft.id,
        batch_id: batch.id,
        full_name: draft.full_name.trim(),
        role: draft.role,
        affiliation: draft.affiliation.trim() || null,
        link_url: link || null,
        photo_path,
        sort_order: Number(draft.sort_order) || 0,
        published: draft.published,
      })
      if (draft.photo_path && photo_path !== draft.photo_path) await removeFile(BUCKET_PHOTOS, draft.photo_path)
      setDraft(null)
      list.reload()
      setMsg({ kind: 'success', text: 'Team member saved.' })
    } catch (err) {
      if (newPath) await removeFile(BUCKET_PHOTOS, newPath)
      setMsg({ kind: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (r: StaffRow) => {
    if (!window.confirm(`Remove ${r.full_name} from the ${batch.name} team?`)) return
    try {
      await deleteRow('staff', r.id)
      await removeFile(BUCKET_PHOTOS, r.photo_path)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  const toggle = async (r: StaffRow) => {
    try {
      await setPublished('staff', r.id, !r.published)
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
        <Card title={draft.id ? 'Edit team member' : `Add to the ${batch.name} team`}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Full name" required value={draft.full_name} onChange={(e) => setDraft({ ...draft, full_name: e.target.value })} />
            <SelectInput label="Role" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value as StaffRole })}>
              {staffRoles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </SelectInput>
            <TextInput label="School / university / company" placeholder="Addis Ababa University" value={draft.affiliation} onChange={(e) => setDraft({ ...draft, affiliation: e.target.value })} />
            <TextInput label="Profile link (optional)" type="url" placeholder="https://linkedin.com/in/…" value={draft.link_url} onChange={(e) => setDraft({ ...draft, link_url: e.target.value })} />

            <div className="sm:col-span-2">
              <Field label="Photo (optional)" hint={`JPG/PNG/WebP, up to ${MAX_MB} MB. Square photos look best.`}>
                <input type="file" accept="image/*" className={control} onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
              </Field>
              {draft.photo_path && !photo && (
                <div className="mt-3 flex items-center gap-3">
                  <img src={publicUrl(BUCKET_PHOTOS, draft.photo_path)} alt="" className="h-14 w-14 rounded-xl object-cover" />
                  <Checkbox label="Remove current photo" checked={removePhoto} onChange={setRemovePhoto} />
                </div>
              )}
            </div>

            <TextInput label="Order" type="number" hint="Smaller numbers appear first within a role; ties sort by name." value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })} />
            <div className="self-end pb-1">
              <Checkbox label="Public" hint="Untick to keep as a hidden draft." checked={draft.published} onChange={(v) => setDraft({ ...draft, published: v })} />
            </div>

            <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-4 sm:col-span-2">
              <Checkbox
                label="This person agreed to be shown on the website"
                hint="Many of our team are still high-school students — get their OK (and a parent/guardian’s if under 18) before publishing a name or photo."
                checked={draft.consent}
                onChange={(v) => setDraft({ ...draft, consent: v })}
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <Btn type="submit" loading={busy}>
                Save team member
              </Btn>
              <Btn type="button" tone="ghost" onClick={() => setDraft(null)} disabled={busy}>
                Cancel
              </Btn>
            </div>
          </form>
        </Card>
      ) : (
        <Card
          title={`${batch.name} — team (${items.length})`}
          action={
            <Btn
              onClick={() => {
                setPhoto(null)
                setRemovePhoto(false)
                setMsg(null)
                setDraft(blank())
              }}
            >
              <Plus className="h-4 w-4" /> Add team member
            </Btn>
          }
        >
          {list.loading ? (
            <p className="text-sm text-neutral-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-sm text-neutral-500">No team members added for this batch yet.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {items.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
                  {r.photo_path ? (
                    <img src={publicUrl(BUCKET_PHOTOS, r.photo_path)} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <User className="h-5 w-5" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-neutral-900 dark:text-white">{r.full_name}</p>
                    <p className="truncate text-xs text-neutral-500">{[r.role, r.affiliation].filter(Boolean).join(' · ')}</p>
                  </div>
                  <PublishedBadge published={r.published} onToggle={() => toggle(r)} />
                  <Btn tone="ghost" onClick={() => edit(r)} aria-label={`Edit ${r.full_name}`}>
                    <Pencil className="h-4 w-4" /> Edit
                  </Btn>
                  <Btn tone="danger" onClick={() => remove(r)} aria-label={`Delete ${r.full_name}`}>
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
