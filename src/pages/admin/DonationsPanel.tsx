import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import {
  deleteRow,
  donationKindLabels,
  fetchDonationMethods,
  fetchSupporters,
  safeUrl,
  saveRow,
  setPublished,
  type DonationKind,
  type DonationMethod,
  type Supporter,
} from '@/lib/api'
import { useLoad } from '@/hooks/useLoad'
import { Btn, Card, Checkbox, errMsg, Notice, PublishedBadge, SelectInput, TextArea, TextInput } from './ui'

type Msg = { kind: 'error' | 'success'; text: string } | null

/* ------------------------------ ways to give ------------------------------ */

interface MDraft {
  id?: string
  kind: DonationKind
  label: string
  account_name: string
  account_number: string
  link_url: string
  instructions: string
  sort_order: string
  published: boolean
}
const blankM = (): MDraft => ({ kind: 'bank', label: '', account_name: '', account_number: '', link_url: '', instructions: '', sort_order: '0', published: false })

function Methods({ setMsg }: { setMsg: (m: Msg) => void }) {
  const list = useLoad(() => fetchDonationMethods(false), [])
  const [draft, setDraft] = useState<MDraft | null>(null)
  const [busy, setBusy] = useState(false)
  const items = list.data ?? []

  const edit = (m: DonationMethod) => {
    setMsg(null)
    setDraft({
      id: m.id,
      kind: m.kind,
      label: m.label,
      account_name: m.account_name ?? '',
      account_number: m.account_number ?? '',
      link_url: m.link_url ?? '',
      instructions: m.instructions ?? '',
      sort_order: String(m.sort_order),
      published: m.published,
    })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const link = draft.link_url.trim()
    if (link && !safeUrl(link)) return setMsg({ kind: 'error', text: 'The payment link must start with http:// or https://' })
    if (!link && !draft.account_number.trim() && !draft.instructions.trim()) return setMsg({ kind: 'error', text: 'Add an account number, a payment link or instructions so donors know how to give.' })
    setBusy(true)
    try {
      await saveRow('donation_methods', {
        id: draft.id,
        kind: draft.kind,
        label: draft.label.trim(),
        account_name: draft.account_name.trim() || null,
        account_number: draft.account_number.trim() || null,
        link_url: link || null,
        instructions: draft.instructions.trim() || null,
        sort_order: Number(draft.sort_order) || 0,
        published: draft.published,
      })
      setDraft(null)
      list.reload()
      setMsg({ kind: 'success', text: 'Way to give saved.' })
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (m: DonationMethod) => {
    if (!window.confirm(`Delete "${m.label}"?`)) return
    try {
      await deleteRow('donation_methods', m.id)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }
  const toggle = async (m: DonationMethod) => {
    try {
      await setPublished('donation_methods', m.id, !m.published)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  if (draft)
    return (
      <Card title={draft.id ? 'Edit way to give' : 'Add a way to give'}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <SelectInput label="Type" value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as DonationKind })}>
            {(Object.keys(donationKindLabels) as DonationKind[]).map((k) => (
              <option key={k} value={k}>
                {donationKindLabels[k]}
              </option>
            ))}
          </SelectInput>
          <TextInput label="Name shown to donors" required placeholder="Commercial Bank of Ethiopia / Telebirr / PayPal" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} />
          <TextInput label="Account holder name" value={draft.account_name} onChange={(e) => setDraft({ ...draft, account_name: e.target.value })} />
          <TextInput label="Account / phone number" hint="Shown publicly with a copy button — double-check every digit." value={draft.account_number} onChange={(e) => setDraft({ ...draft, account_number: e.target.value })} />
          <TextInput className="sm:col-span-2" label="Payment link (optional)" type="url" placeholder="https://…" value={draft.link_url} onChange={(e) => setDraft({ ...draft, link_url: e.target.value })} />
          <TextArea className="sm:col-span-2" label="Instructions (optional)" hint="e.g. “Use ‘HAS Coders’ as the reference and send us the receipt on Telegram.”" value={draft.instructions} onChange={(e) => setDraft({ ...draft, instructions: e.target.value })} />
          <TextInput label="Order" type="number" value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })} />
          <div className="self-end pb-1">
            <Checkbox label="Public" hint="Only publish once the details are verified." checked={draft.published} onChange={(v) => setDraft({ ...draft, published: v })} />
          </div>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Btn type="submit" loading={busy}>
              Save
            </Btn>
            <Btn type="button" tone="ghost" onClick={() => setDraft(null)}>
              Cancel
            </Btn>
          </div>
        </form>
      </Card>
    )

  return (
    <Card
      title="Ways to give"
      action={
        <Btn
          onClick={() => {
            setMsg(null)
            setDraft(blankM())
          }}
        >
          <Plus className="h-4 w-4" /> Add way to give
        </Btn>
      }
    >
      {list.error && <Notice kind="error">{list.error}</Notice>}
      {list.loading ? (
        <p className="text-sm text-neutral-500">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-neutral-500">None yet. Until you publish one, the Donate page asks people to contact you.</p>
      ) : (
        <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {items.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-neutral-900 dark:text-white">{m.label}</p>
                <p className="truncate text-xs text-neutral-500">{[donationKindLabels[m.kind], m.account_number].filter(Boolean).join(' · ')}</p>
              </div>
              <PublishedBadge published={m.published} onToggle={() => toggle(m)} />
              <Btn tone="ghost" onClick={() => edit(m)} aria-label={`Edit ${m.label}`}>
                <Pencil className="h-4 w-4" /> Edit
              </Btn>
              <Btn tone="danger" onClick={() => remove(m)} aria-label={`Delete ${m.label}`}>
                <Trash2 className="h-4 w-4" />
              </Btn>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/* ------------------------------ supporters ------------------------------ */

interface SDraft {
  id?: string
  name: string
  kind: 'individual' | 'organization'
  note: string
  link_url: string
  sort_order: string
  published: boolean
  consent: boolean
}
const blankS = (): SDraft => ({ name: '', kind: 'individual', note: '', link_url: '', sort_order: '0', published: true, consent: false })

function Supporters({ setMsg }: { setMsg: (m: Msg) => void }) {
  const list = useLoad(() => fetchSupporters(false), [])
  const [draft, setDraft] = useState<SDraft | null>(null)
  const [busy, setBusy] = useState(false)
  const items = list.data ?? []

  const edit = (s: Supporter) => {
    setMsg(null)
    setDraft({ id: s.id, name: s.name, kind: s.kind, note: s.note ?? '', link_url: s.link_url ?? '', sort_order: String(s.sort_order), published: s.published, consent: true })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const link = draft.link_url.trim()
    if (link && !safeUrl(link)) return setMsg({ kind: 'error', text: 'The link must start with http:// or https://' })
    if (draft.published && !draft.consent) return setMsg({ kind: 'error', text: 'Please confirm the supporter agreed to be thanked publicly.' })
    setBusy(true)
    try {
      await saveRow('supporters', {
        id: draft.id,
        name: draft.name.trim(),
        kind: draft.kind,
        note: draft.note.trim() || null,
        link_url: link || null,
        sort_order: Number(draft.sort_order) || 0,
        published: draft.published,
      })
      setDraft(null)
      list.reload()
      setMsg({ kind: 'success', text: 'Supporter saved.' })
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (s: Supporter) => {
    if (!window.confirm(`Remove "${s.name}" from the thank-you list?`)) return
    try {
      await deleteRow('supporters', s.id)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }
  const toggle = async (s: Supporter) => {
    try {
      await setPublished('supporters', s.id, !s.published)
      list.reload()
    } catch (err) {
      setMsg({ kind: 'error', text: errMsg(err) })
    }
  }

  if (draft)
    return (
      <Card title={draft.id ? 'Edit supporter' : 'Add a supporter'}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Name" required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <SelectInput label="Type" value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as SDraft['kind'] })}>
            <option value="individual">Individual</option>
            <option value="organization">Organization</option>
          </SelectInput>
          <TextInput className="sm:col-span-2" label="What they did (optional)" placeholder="Hosted Cohort 1 / Sponsored certificates" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
          <TextInput className="sm:col-span-2" label="Website (optional)" type="url" placeholder="https://…" value={draft.link_url} onChange={(e) => setDraft({ ...draft, link_url: e.target.value })} />
          <TextInput label="Order" type="number" value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })} />
          <div className="self-end pb-1">
            <Checkbox label="Public" checked={draft.published} onChange={(v) => setDraft({ ...draft, published: v })} />
          </div>
          <div className="rounded-xl border border-secondary/40 bg-secondary/10 p-4 sm:col-span-2">
            <Checkbox label="They agreed to be thanked publicly" hint="Some donors prefer to stay anonymous — only list people who said yes." checked={draft.consent} onChange={(v) => setDraft({ ...draft, consent: v })} />
          </div>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Btn type="submit" loading={busy}>
              Save
            </Btn>
            <Btn type="button" tone="ghost" onClick={() => setDraft(null)}>
              Cancel
            </Btn>
          </div>
        </form>
      </Card>
    )

  return (
    <Card
      title={`Supporters & sponsors (${items.length})`}
      action={
        <Btn
          onClick={() => {
            setMsg(null)
            setDraft(blankS())
          }}
        >
          <Plus className="h-4 w-4" /> Add supporter
        </Btn>
      }
    >
      {list.error && <Notice kind="error">{list.error}</Notice>}
      {list.loading ? (
        <p className="text-sm text-neutral-500">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-neutral-500">No supporters listed yet.</p>
      ) : (
        <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {items.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-neutral-900 dark:text-white">{s.name}</p>
                <p className="truncate text-xs text-neutral-500">{[s.kind === 'organization' ? 'Organization' : 'Individual', s.note].filter(Boolean).join(' · ')}</p>
              </div>
              <PublishedBadge published={s.published} onToggle={() => toggle(s)} />
              <Btn tone="ghost" onClick={() => edit(s)} aria-label={`Edit ${s.name}`}>
                <Pencil className="h-4 w-4" /> Edit
              </Btn>
              <Btn tone="danger" onClick={() => remove(s)} aria-label={`Delete ${s.name}`}>
                <Trash2 className="h-4 w-4" />
              </Btn>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default function DonationsPanel() {
  const [msg, setMsg] = useState<Msg>(null)
  return (
    <div className="space-y-6">
      <Notice kind="info">
        Publish only payment details you have verified. Money questions (“where does it go?”) deserve a clear answer — keep receipts and tell donors how gifts are used.
      </Notice>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      <Methods setMsg={setMsg} />
      <Supporters setMsg={setMsg} />
    </div>
  )
}
