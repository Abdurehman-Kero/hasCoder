import { useState } from 'react'
import { ExternalLink, FileUp, Pencil, Plus, Trash2 } from 'lucide-react'
import {
  BUCKET_MATERIALS,
  deleteRow,
  fetchMaterials,
  kindLabels,
  kinds,
  publicUrl,
  removeFile,
  saveRow,
  setPublished,
  uploadFile,
  type Batch,
  type Material,
  type MaterialKind,
} from '@/lib/api'
import { useLoad } from '@/hooks/useLoad'
import { Btn, Card, Checkbox, control, errMsg, Field, Notice, PublishedBadge, SelectInput, TextArea, TextInput } from './ui'

const MAX_MB = 50

interface Draft {
  id?: string
  title: string
  description: string
  kind: MaterialKind
  day: string
  external_url: string
  sort_order: string
  published: boolean
  file_path: string | null
  file_name: string | null
}

const blank = (): Draft => ({ title: '', description: '', kind: 'slides', day: '', external_url: '', sort_order: '0', published: true, file_path: null, file_name: null })

export default function MaterialsPanel({ batches }: { batches: Batch[] }) {
  const [batchId, setBatchId] = useState(batches[0]?.id ?? '')
  const batch = batches.find((b) => b.id === batchId) ?? batches[0]
  const list = useLoad(() => (batch ? fetchMaterials(batch.id, false) : Promise.resolve([] as Material[])), [batch?.id])

  const [draft, setDraft] = useState<Draft | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)

  if (!batch) return <Notice kind="info">Create a batch first (Batches tab), then you can add its course materials here.</Notice>

  const edit = (m: Material) => {
    setFile(null)
    setMsg(null)
    setDraft({
      id: m.id,
      title: m.title,
      description: m.description ?? '',
      kind: m.kind,
      day: m.day === null ? '' : String(m.day),
      external_url: m.external_url ?? '',
      sort_order: String(m.sort_order),
      published: m.published,
      file_path: m.file_path,
      file_name: m.file_name,
    })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    setMsg(null)
    const url = draft.external_url.trim()
    if (!file && !draft.file_path && !url) return setMsg({ kind: 'error', text: 'Upload a file or paste a link.' })
    if (url && !/^https?:\/\//i.test(url)) return setMsg({ kind: 'error', text: 'The link must start with http:// or https://' })
    if (file && file.size > MAX_MB * 1024 * 1024) return setMsg({ kind: 'error', text: `That file is larger than ${MAX_MB} MB. Upload it to Google Drive/YouTube and paste the link instead.` })

    setBusy(true)
    let newPath: string | null = null
    try {
      let file_path = draft.file_path
      let file_name = draft.file_name
      if (file) {
        newPath = await uploadFile(BUCKET_MATERIALS, batch.slug, file)
        file_path = newPath
        file_name = file.name
      }
      await saveRow('materials', {
        id: draft.id,
        batch_id: batch.id,
        title: draft.title.trim(),
        description: draft.description.trim() || null,
        kind: draft.kind,
        day: draft.day === '' ? null : Number(draft.day),
        file_path,
        file_name,
        external_url: url || null,
        sort_order: Number(draft.sort_order) || 0,
        published: draft.published,
      })
      if (file && draft.file_path) await removeFile(BUCKET_MATERIALS, draft.file_path) // replaced
      setDraft(null)
      setFile(null)
      list.reload()
      setMsg({ kind: 'success', text: 'Material saved.' })
    } catch (err) {
      if (newPath) await removeFile(BUCKET_MATERIALS, newPath) // don't leave orphans
      setMsg({ kind: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (m: Material) => {
    if (!window.confirm(`Delete "${m.title}"? The uploaded file will be removed too.`)) return
    try {
      await deleteRow('materials', m.id)
      await removeFile(BUCKET_MATERIALS, m.file_path)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  const toggle = async (m: Material) => {
    try {
      await setPublished('materials', m.id, !m.published)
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
        <Card title={draft.id ? 'Edit material' : `Add material to ${batch.name}`}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <TextInput className="sm:col-span-2" label="Title" required placeholder="Day 3 — Loops and lists (slides)" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            <TextArea className="sm:col-span-2" label="Description (optional)" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            <SelectInput label="Type" value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as MaterialKind })}>
              {kinds.map((k) => (
                <option key={k} value={k}>
                  {kindLabels[k]}
                </option>
              ))}
            </SelectInput>
            <TextInput label="Day" type="number" min={1} max={30} placeholder="Leave empty for general" hint="Which class day it belongs to." value={draft.day} onChange={(e) => setDraft({ ...draft, day: e.target.value })} />

            <div className="rounded-xl border border-dashed border-neutral-300 p-4 sm:col-span-2 dark:border-neutral-700">
              <Field label="File" hint={`PDF, slides, images, zip, .py … up to ${MAX_MB} MB.`}>
                <input type="file" className={control} onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </Field>
              {draft.file_path && !file && (
                <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                  Current file: <strong>{draft.file_name}</strong> — choose a new file above to replace it.
                </p>
              )}
              <p className="my-3 text-center text-xs font-semibold tracking-wider text-neutral-400 uppercase">or</p>
              <TextInput label="Link instead of a file" type="url" placeholder="https://youtube.com/…  /  Google Drive  /  GitHub" value={draft.external_url} onChange={(e) => setDraft({ ...draft, external_url: e.target.value })} />
            </div>

            <TextInput label="Order within the day" type="number" hint="Smaller numbers appear first." value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })} />
            <div className="self-end pb-1">
              <Checkbox label="Public" hint="Untick to keep it as a hidden draft." checked={draft.published} onChange={(v) => setDraft({ ...draft, published: v })} />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <Btn type="submit" loading={busy}>
                <FileUp className="h-4 w-4" /> {busy ? 'Saving…' : 'Save material'}
              </Btn>
              <Btn type="button" tone="ghost" onClick={() => setDraft(null)} disabled={busy}>
                Cancel
              </Btn>
            </div>
          </form>
        </Card>
      ) : (
        <Card
          title={`${batch.name} — materials (${items.length})`}
          action={
            <Btn
              onClick={() => {
                setFile(null)
                setMsg(null)
                setDraft(blank())
              }}
            >
              <Plus className="h-4 w-4" /> Add material
            </Btn>
          }
        >
          {list.loading ? (
            <p className="text-sm text-neutral-500">Loading…</p>
          ) : items.length === 0 ? (
            <p className="text-sm text-neutral-500">Nothing uploaded for this batch yet.</p>
          ) : (
            <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {items.map((m) => (
                <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="w-16 shrink-0 text-xs font-semibold text-primary uppercase dark:text-primary-light">{m.day === null ? 'General' : `Day ${m.day}`}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-neutral-900 dark:text-white">{m.title}</p>
                    <p className="truncate text-xs text-neutral-500">
                      {kindLabels[m.kind]} · {m.file_name ?? m.external_url}
                    </p>
                  </div>
                  <a
                    href={m.file_path ? publicUrl(BUCKET_MATERIALS, m.file_path) : (m.external_url ?? '#')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-primary"
                    aria-label={`Open ${m.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <PublishedBadge published={m.published} onToggle={() => toggle(m)} />
                  <Btn tone="ghost" onClick={() => edit(m)} aria-label={`Edit ${m.title}`}>
                    <Pencil className="h-4 w-4" /> Edit
                  </Btn>
                  <Btn tone="danger" onClick={() => remove(m)} aria-label={`Delete ${m.title}`}>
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
