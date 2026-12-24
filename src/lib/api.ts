import { supabase } from './supabase'

export type MaterialKind = 'slides' | 'notes' | 'problem-set' | 'solution' | 'video' | 'code' | 'link' | 'other'

export const kindLabels: Record<MaterialKind, string> = {
  slides: 'Slides',
  notes: 'Lecture notes',
  'problem-set': 'Problem set',
  solution: 'Solutions',
  video: 'Video',
  code: 'Code',
  link: 'Link',
  other: 'Other',
}
export const kinds = Object.keys(kindLabels) as MaterialKind[]

export interface Batch {
  id: string
  slug: string
  name: string
  year: number
  summary: string | null
  venue: string | null
  start_date: string | null
  end_date: string | null
  published: boolean
  created_at: string
}

export interface Material {
  id: string
  batch_id: string
  title: string
  description: string | null
  kind: MaterialKind
  day: number | null
  file_path: string | null
  file_name: string | null
  external_url: string | null
  published: boolean
  sort_order: number
  created_at: string
}

export interface AlumniRow {
  id: string
  batch_id: string
  full_name: string
  hometown: string | null
  school: string | null
  info: string | null
  photo_path: string | null
  published: boolean
  sort_order: number
  created_at: string
}

export const staffRoles = ['Instructor', 'Teaching Assistant', 'Organizer', 'Guest Speaker'] as const
export type StaffRole = (typeof staffRoles)[number]
/** Heading used on the public Team page for each role. */
export const staffGroupTitle: Record<StaffRole, string> = {
  Instructor: 'Instructors',
  'Teaching Assistant': 'Teaching Assistants',
  Organizer: 'Organizers',
  'Guest Speaker': 'Guest Speakers',
}

export interface StaffRow {
  id: string
  batch_id: string
  full_name: string
  role: StaffRole
  affiliation: string | null
  bio: string | null
  photo_path: string | null
  link_url: string | null
  published: boolean
  sort_order: number
  created_at: string
}

export type DonationKind = 'bank' | 'mobile' | 'online' | 'other'
export const donationKindLabels: Record<DonationKind, string> = {
  bank: 'Bank transfer',
  mobile: 'Mobile money',
  online: 'Online payment',
  other: 'Other',
}
export interface DonationMethod {
  id: string
  kind: DonationKind
  label: string
  account_name: string | null
  account_number: string | null
  link_url: string | null
  instructions: string | null
  published: boolean
  sort_order: number
  created_at: string
}

export interface Supporter {
  id: string
  name: string
  kind: 'individual' | 'organization'
  note: string | null
  link_url: string | null
  published: boolean
  sort_order: number
  created_at: string
}

export type Table = 'batches' | 'materials' | 'alumni' | 'staff' | 'donation_methods' | 'supporters'
export const BUCKET_MATERIALS = 'materials'
export const BUCKET_PHOTOS = 'alumni-photos'

function client() {
  if (!supabase) throw new Error('The backend is not configured yet (missing Supabase settings).')
  return supabase
}

function check<T>(res: { data: T | null; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message)
  return res.data as T
}

export function publicUrl(bucket: string, path: string): string {
  return client().storage.from(bucket).getPublicUrl(path).data.publicUrl
}

/* ------------------------------ reads ------------------------------ */
// `onlyPublished` is also enforced by the database (row-level security) for visitors;
// the explicit filter keeps the public pages clean even when an admin is logged in.

export async function fetchBatches(onlyPublished = true): Promise<Batch[]> {
  let q = client().from('batches').select('*').order('year', { ascending: false }).order('created_at', { ascending: false })
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as Batch[]
}

export async function fetchMaterials(batchId: string | null, onlyPublished = true): Promise<Material[]> {
  let q = client().from('materials').select('*').order('day', { ascending: true, nullsFirst: false }).order('sort_order').order('created_at')
  if (batchId) q = q.eq('batch_id', batchId)
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as Material[]
}

export async function fetchAlumni(batchId: string | null, onlyPublished = true): Promise<AlumniRow[]> {
  let q = client().from('alumni').select('*').order('sort_order').order('full_name')
  if (batchId) q = q.eq('batch_id', batchId)
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as AlumniRow[]
}

export async function fetchStaff(batchId: string | null, onlyPublished = true): Promise<StaffRow[]> {
  let q = client().from('staff').select('*').order('sort_order').order('full_name')
  if (batchId) q = q.eq('batch_id', batchId)
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as StaffRow[]
}

export async function fetchDonationMethods(onlyPublished = true): Promise<DonationMethod[]> {
  let q = client().from('donation_methods').select('*').order('sort_order').order('created_at')
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as DonationMethod[]
}

export async function fetchSupporters(onlyPublished = true): Promise<Supporter[]> {
  let q = client().from('supporters').select('*').order('sort_order').order('name')
  if (onlyPublished) q = q.eq('published', true)
  return check(await q) as Supporter[]
}

/** Only ever render http(s) links that an admin typed (blocks javascript: URLs). */
export const safeUrl = (u: string | null | undefined) => (u && /^https?:\/\//i.test(u.trim()) ? u.trim() : null)

/* ------------------------- admin writes ---------------------------- */

export async function saveRow(table: Table, row: Record<string, unknown> & { id?: string }): Promise<void> {
  const { id, ...values } = row
  const res = id ? await client().from(table).update(values).eq('id', id) : await client().from(table).insert(values)
  if (res.error) throw new Error(res.error.message)
}

export async function setPublished(table: Table, id: string, published: boolean): Promise<void> {
  const res = await client().from(table).update({ published }).eq('id', id)
  if (res.error) throw new Error(res.error.message)
}

export async function deleteRow(table: Table, id: string): Promise<void> {
  const res = await client().from(table).delete().eq('id', id)
  if (res.error) throw new Error(res.error.message)
}

const safeName = (n: string) => n.normalize('NFKD').replace(/[^\w.\-]+/g, '_').slice(-80)

/** Uploads to a public bucket under `<folder>/<random-id>-<name>` and returns the stored path. */
export async function uploadFile(bucket: string, folder: string, file: File): Promise<string> {
  const path = `${folder}/${crypto.randomUUID()}-${safeName(file.name)}`
  const res = await client().storage.from(bucket).upload(path, file, { contentType: file.type || undefined, cacheControl: '3600', upsert: false })
  if (res.error) throw new Error(res.error.message)
  return path
}

/** Best-effort cleanup — a failure here must never block the admin's action. */
export async function removeFile(bucket: string, path: string | null | undefined): Promise<void> {
  if (!path) return
  try {
    await client().storage.from(bucket).remove([path])
  } catch {
    /* ignore */
  }
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
