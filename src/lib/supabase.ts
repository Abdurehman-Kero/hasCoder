import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** True once the two public Supabase settings are present in the environment. */
export const hasBackend = Boolean(url && key)

/**
 * The anon key is meant to be public — what protects the data is the row-level security
 * in supabase/schema.sql, not the secrecy of this key. Never put the service_role key here.
 */
export const supabase = hasBackend ? createClient(url!, key!, { auth: { persistSession: true, autoRefreshToken: true } }) : null
