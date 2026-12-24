import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

export type AuthState = 'loading' | 'signed-out' | 'not-admin' | 'admin'

/** Session + "is this person in the admins table?" check. Authorisation is enforced by the database either way. */
export function useAdminAuth() {
  const [session, setSession] = useState<Session | null>(null)
  const [state, setState] = useState<AuthState>('loading')

  const evaluate = useCallback(async (s: Session | null) => {
    setSession(s)
    if (!supabase || !s) return setState('signed-out')
    const { data, error } = await supabase.from('admins').select('user_id').eq('user_id', s.user.id).maybeSingle()
    setState(!error && data ? 'admin' : 'not-admin')
  }, [])

  useEffect(() => {
    if (!supabase) return
    let alive = true
    supabase.auth.getSession().then(({ data }) => {
      if (alive) void evaluate(data.session)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      // defer: never call supabase from inside the auth callback synchronously
      setTimeout(() => {
        if (alive) void evaluate(s)
      }, 0)
    })
    return () => {
      alive = false
      sub.subscription.unsubscribe()
    }
  }, [evaluate])

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase!.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Wrong email or password.' : error.message)
  }
  const signOut = async () => {
    await supabase!.auth.signOut()
  }

  return { session, state, signIn, signOut }
}
