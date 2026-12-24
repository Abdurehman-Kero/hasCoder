/**
 * Local-only test data. Everything is labelled "Demo" so nothing here can be mistaken for real people,
 * accounts or payment details. NEVER run this against the production project.
 */
import { createClient } from '@supabase/supabase-js'

export const LOCAL_ADMIN = { email: 'admin@hascoders.local', password: 'admin12345' }

export async function seed({ url, serviceKey }) {
  if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(url)) {
    console.error(`\n✖ Refusing to seed ${url} — this script only runs against the local database.\n`)
    process.exit(1)
  }
  const sb = createClient(url, serviceKey, { auth: { persistSession: false } })
  const must = (r, what) => {
    if (r.error) throw new Error(`${what}: ${r.error.message}`)
    return r.data
  }

  // 1) admin login ---------------------------------------------------------
  let userId
  const created = await sb.auth.admin.createUser({ ...LOCAL_ADMIN, email_confirm: true })
  if (created.error) {
    const list = must(await sb.auth.admin.listUsers({ perPage: 200 }), 'list users')
    userId = list.users.find((u) => u.email === LOCAL_ADMIN.email)?.id
    if (!userId) throw new Error(`create admin: ${created.error.message}`)
  } else userId = created.data.user.id
  must(await sb.from('admins').upsert({ user_id: userId }), 'make admin')

  // 2) batches ---------------------------------------------------------------
  const cohort1 = must(await sb.from('batches').select('id').eq('slug', 'cohort-1').maybeSingle(), 'cohort-1')
  if (!cohort1) throw new Error('Cohort 1 is missing — did the schema apply? Try: npm run db:reset')
  let demo = must(await sb.from('batches').select('id').eq('slug', 'demo-2027').maybeSingle(), 'demo batch')
  if (!demo) {
    demo = must(
      await sb
        .from('batches')
        .insert({ slug: 'demo-2027', name: 'Demo Cohort', year: 2027, summary: 'A made-up batch so you can test tabs and years. Delete it in /admin.', venue: 'Demo venue', published: true })
        .select('id')
        .single(),
      'insert demo batch',
    )
  }

  // 3) a real uploaded file, to test the storage → download path ------------
  const existing = must(await sb.from('materials').select('id').eq('batch_id', cohort1.id).like('title', '[Demo]%'), 'materials check')
  if (existing.length === 0) {
    const text = '# Demo notes\n\nThis file was uploaded by `npm run db:seed` to test storage downloads.\n\n```python\nprint("Hello, HAS Coders!")\n```\n'
    const path = `cohort-1/${crypto.randomUUID()}-demo-notes.md`
    must(await sb.storage.from('materials').upload(path, new Blob([text], { type: 'text/markdown' }), { contentType: 'text/markdown' }), 'upload demo file')
    must(
      await sb.from('materials').insert([
        { batch_id: cohort1.id, title: '[Demo] Day 1 — Hello, Python (notes)', description: 'Uploaded file — tests downloads from storage.', kind: 'notes', day: 1, file_path: path, file_name: 'demo-notes.md', published: true, sort_order: 0 },
        { batch_id: cohort1.id, title: '[Demo] Day 1 — practice problems', description: 'A link instead of a file.', kind: 'problem-set', day: 1, external_url: 'https://docs.python.org/3/tutorial/', published: true, sort_order: 1 },
        { batch_id: cohort1.id, title: '[Demo] Day 2 — recorded lesson', kind: 'video', day: 2, external_url: 'https://www.youtube.com/', published: true, sort_order: 0 },
        { batch_id: cohort1.id, title: '[Demo] Cheat sheet', kind: 'other', day: null, external_url: 'https://www.python.org/', published: true, sort_order: 0 },
        { batch_id: cohort1.id, title: '[Demo] Hidden draft (should NOT appear publicly)', kind: 'notes', day: 3, external_url: 'https://example.com/', published: false, sort_order: 0 },
        { batch_id: demo.id, title: '[Demo] Next year’s syllabus', kind: 'slides', day: 1, external_url: 'https://example.com/', published: true, sort_order: 0 },
      ]),
      'insert materials',
    )
  }

  // 4) people, donations --------------------------------------------------------
  const hasStaff = must(await sb.from('staff').select('id').like('full_name', 'Demo %'), 'staff check')
  if (hasStaff.length === 0) {
    must(
      await sb.from('staff').insert([
        { batch_id: cohort1.id, full_name: 'Demo Instructor', role: 'Instructor', affiliation: 'Demo University', published: true },
        { batch_id: cohort1.id, full_name: 'Demo Assistant', role: 'Teaching Assistant', affiliation: 'Demo High School', published: true },
        { batch_id: cohort1.id, full_name: 'Demo Organizer', role: 'Organizer', affiliation: 'HAS Coders', published: true },
        { batch_id: demo.id, full_name: 'Demo Instructor 2027', role: 'Instructor', affiliation: 'Demo University', published: true },
        { batch_id: cohort1.id, full_name: 'Demo Hidden Person', role: 'Instructor', published: false },
      ]),
      'insert staff',
    )
    must(
      await sb.from('alumni').insert([
        { batch_id: cohort1.id, full_name: 'Demo Student', hometown: 'Demo Town', school: 'Demo High School', info: 'A made-up student used to test the Alumni page.', published: true },
        { batch_id: cohort1.id, full_name: 'Demo Hidden Student', published: false },
      ]),
      'insert alumni',
    )
    must(
      await sb.from('donation_methods').insert([
        { kind: 'bank', label: 'Demo Bank (NOT REAL)', account_name: 'Demo Account', account_number: '0000 0000 0000', instructions: 'DEMO ONLY — not a real account. Delete this in /admin → Donations.', published: true },
        { kind: 'online', label: 'Demo online payment', link_url: 'https://example.com/pay', published: true },
        { kind: 'mobile', label: 'Demo hidden method', account_number: '0900000000', published: false },
      ]),
      'insert donation methods',
    )
    must(
      await sb.from('supporters').insert([
        { name: 'Demo Supporter', kind: 'individual', note: 'Test entry', published: true },
        { name: 'Demo Company', kind: 'organization', note: 'Sponsored a demo cohort', published: true },
      ]),
      'insert supporters',
    )
  }

  console.log(`
✔ Local database seeded.

  Admin login:  ${LOCAL_ADMIN.email}  /  ${LOCAL_ADMIN.password}     (local only)
  Open:         http://localhost:5173/admin
  Demo rows are labelled "Demo" / "[Demo]". Delete them in /admin, or start fresh with: npm run db:reset
`)
}
