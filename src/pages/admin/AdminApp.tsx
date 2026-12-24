import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, ExternalLink, GraduationCap, Heart, Layers, LogOut, ShieldAlert, UsersRound } from 'lucide-react'
import { LogoMark } from '@/components/ui/Logo'
import { fetchBatches } from '@/lib/api'
import { hasBackend } from '@/lib/supabase'
import { useLoad } from '@/hooks/useLoad'
import { cn } from '@/lib/cn'
import { site } from '@/config/site'
import { useAdminAuth } from './useAdminAuth'
import BatchesPanel from './BatchesPanel'
import MaterialsPanel from './MaterialsPanel'
import AlumniPanel from './AlumniPanel'
import StaffPanel from './StaffPanel'
import DonationsPanel from './DonationsPanel'
import { Btn, Card, errMsg, Notice, TextInput } from './ui'

/** Keep the admin area out of search engines and out of the site's normal chrome. */
function useAdminMeta() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Admin | HAS Coders'
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex,nofollow'
    document.head.appendChild(m)
    return () => {
      document.title = prev
      m.remove()
    }
  }, [])
}

function Shell({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-dark-bg">
      <header className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-dark-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <LogoMark className="h-9" />
          <div className="mr-auto leading-tight">
            <p className="font-heading text-sm font-extrabold tracking-wider text-primary uppercase dark:text-primary-light">HAS Coders</p>
            <p className="text-xs text-neutral-500">Admin panel</p>
          </div>
          {right}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  )
}

function NotConfigured() {
  return (
    <Shell>
      <Card title="The backend isn’t connected yet">
        <p className="mb-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          The admin panel needs a free Supabase project. Follow the “Admin panel” steps in <strong>README.md</strong> (about 10 minutes), then
          set <code className="rounded bg-neutral-100 px-1.5 py-0.5 dark:bg-neutral-800">VITE_SUPABASE_URL</code> and{' '}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 dark:bg-neutral-800">VITE_SUPABASE_ANON_KEY</code> and rebuild.
        </p>
        <Link to="/" className="text-sm font-semibold text-primary hover:underline">
          ← Back to the website
        </Link>
      </Card>
    </Shell>
  )
}

function Login({ signIn }: { signIn: (e: string, p: string) => Promise<void> }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(email.trim(), password)
    } catch (err) {
      setError(errMsg(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 dark:bg-dark-bg">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <LogoMark className="mb-3 h-14" />
          <h1 className="font-heading text-2xl font-bold text-neutral-900 dark:text-white">Admin sign in</h1>
          <p className="text-sm text-neutral-500">For the HAS Coders teaching team</p>
        </div>
        <Card>
          <form onSubmit={submit} className="space-y-4">
            <TextInput label="Email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
            <TextInput label="Password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <Notice kind="error">{error}</Notice>}
            <Btn type="submit" loading={busy} className="w-full">
              Sign in
            </Btn>
          </form>
        </Card>
        <p className="mt-4 text-center text-xs text-neutral-500">
          Forgot your password? Ask the site owner to reset it in Supabase, or email {site.email}.
        </p>
        <p className="mt-2 text-center text-xs">
          <Link to="/" className="font-semibold text-primary hover:underline">
            ← Back to the website
          </Link>
        </p>
      </div>
    </div>
  )
}

type Tab = 'batches' | 'materials' | 'team' | 'alumni' | 'donations'
const tabs: { id: Tab; label: string; icon: typeof Layers }[] = [
  { id: 'batches', label: 'Batches', icon: Layers },
  { id: 'materials', label: 'Course materials', icon: BookOpen },
  { id: 'team', label: 'Team', icon: UsersRound },
  { id: 'alumni', label: 'Alumni', icon: GraduationCap },
  { id: 'donations', label: 'Donations', icon: Heart },
]

function Dashboard({ email, signOut }: { email: string; signOut: () => void }) {
  const [tab, setTab] = useState<Tab>('materials')
  const batches = useLoad(() => fetchBatches(false), [])
  const list = batches.data ?? []

  return (
    <Shell
      right={
        <>
          <span className="hidden text-xs text-neutral-500 sm:inline">{email}</span>
          <Link to="/materials" target="_blank" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline dark:text-primary-light">
            View site <ExternalLink className="h-3 w-3" />
          </Link>
          <Btn tone="ghost" onClick={signOut}>
            <LogOut className="h-4 w-4" /> Sign out
          </Btn>
        </>
      }
    >
      <nav className="mb-6 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Admin sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition',
              tab === t.id ? 'border-primary bg-primary text-white shadow' : 'border-neutral-200 bg-white text-neutral-600 hover:border-primary dark:border-neutral-700 dark:bg-dark-card dark:text-neutral-300',
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </nav>

      {batches.error && <Notice kind="error">{batches.error}</Notice>}
      {batches.loading && !batches.data ? (
        <p className="text-sm text-neutral-500" role="status">
          Loading…
        </p>
      ) : (
        <>
          {tab === 'batches' && <BatchesPanel batches={list} reload={batches.reload} />}
          {tab === 'materials' && <MaterialsPanel batches={list} />}
          {tab === 'team' && <StaffPanel batches={list} />}
          {tab === 'alumni' && <AlumniPanel batches={list} />}
          {tab === 'donations' && <DonationsPanel />}
        </>
      )}
    </Shell>
  )
}

export default function AdminApp() {
  useAdminMeta()
  const { session, state, signIn, signOut } = useAdminAuth()

  if (!hasBackend) return <NotConfigured />
  if (state === 'loading')
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-dark-bg" role="status" aria-label="Loading">
        <LogoMark className="h-14 animate-pulse" />
      </div>
    )
  if (state === 'signed-out') return <Login signIn={signIn} />
  if (state === 'not-admin')
    return (
      <Shell right={<Btn tone="ghost" onClick={signOut}>Sign out</Btn>}>
        <Card>
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
            <div>
              <h2 className="font-heading text-lg font-bold text-neutral-900 dark:text-white">This account isn’t an admin</h2>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                You’re signed in as <strong>{session?.user.email}</strong>, but that account hasn’t been given admin access. Ask the site owner to add it
                (README → “Add an admin”).
              </p>
            </div>
          </div>
        </Card>
      </Shell>
    )
  return <Dashboard email={session?.user.email ?? ''} signOut={signOut} />
}
