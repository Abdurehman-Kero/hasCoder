-- =====================================================================
-- HAS Coders — database, storage and security setup (Supabase / Postgres)
-- Run this ONCE in: Supabase dashboard → SQL Editor → New query → Run.
-- It is safe to re-run (everything is "if not exists" / "drop … if exists").
-- =====================================================================

-- ---------- who is an admin ------------------------------------------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

drop policy if exists "admins can read their own row" on public.admins;
create policy "admins can read their own row" on public.admins
  for select to authenticated using (user_id = auth.uid());
-- (nobody can insert/update/delete admins from the website; you add admins in the SQL editor)

-- ---------- batches (cohorts) ----------------------------------------
create table if not exists public.batches (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  name       text not null,                 -- e.g. "Cohort 1"
  year       int  not null,                 -- e.g. 2026
  summary    text,
  venue      text,
  start_date date,
  end_date   date,
  published  boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- course materials (per batch) ------------------------------
create table if not exists public.materials (
  id           uuid primary key default gen_random_uuid(),
  batch_id     uuid not null references public.batches (id) on delete cascade,
  title        text not null,
  description  text,
  kind         text not null default 'notes'
               check (kind in ('slides','notes','problem-set','solution','video','code','link','other')),
  day          int,                         -- 1..10, or null for "general"
  file_path    text,                        -- path inside the "materials" storage bucket
  file_name    text,
  external_url text,                        -- or a link (YouTube, GitHub, Google Drive…)
  published    boolean not null default false,
  sort_order   int not null default 0,
  created_at   timestamptz not null default now(),
  check (file_path is not null or external_url is not null)
);
create index if not exists materials_batch_idx on public.materials (batch_id);

-- ---------- alumni / past students (per batch) ------------------------
create table if not exists public.alumni (
  id         uuid primary key default gen_random_uuid(),
  batch_id   uuid not null references public.batches (id) on delete cascade,
  full_name  text not null,
  hometown   text,
  school     text,
  info       text,
  photo_path text,                          -- path inside the "alumni-photos" bucket
  published  boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists alumni_batch_idx on public.alumni (batch_id);

-- ---------- team / staff (per batch, like AddisCoder's "2026 Staff") ---
create table if not exists public.staff (
  id          uuid primary key default gen_random_uuid(),
  batch_id    uuid not null references public.batches (id) on delete cascade,
  full_name   text not null,
  role        text not null default 'Instructor'
              check (role in ('Instructor','Teaching Assistant','Organizer','Guest Speaker')),
  affiliation text,                         -- school / university / company
  bio         text,
  photo_path  text,                         -- path inside the "alumni-photos" bucket (used for all people photos)
  link_url    text,
  published   boolean not null default false,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists staff_batch_idx on public.staff (batch_id);

-- ---------- donations: ways to give + thank-you list -------------------
create table if not exists public.donation_methods (
  id             uuid primary key default gen_random_uuid(),
  kind           text not null default 'bank' check (kind in ('bank','mobile','online','other')),
  label          text not null,             -- e.g. "Commercial Bank of Ethiopia", "Telebirr", "PayPal"
  account_name   text,
  account_number text,
  link_url       text,                      -- a payment page, if there is one
  instructions   text,
  published      boolean not null default false,
  sort_order     int not null default 0,
  created_at     timestamptz not null default now()
);

create table if not exists public.supporters (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  kind       text not null default 'individual' check (kind in ('individual','organization')),
  note       text,                          -- e.g. "Hosted Cohort 1"
  link_url   text,
  published  boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- row-level security ----------------------------------------
alter table public.batches   enable row level security;
alter table public.materials enable row level security;
alter table public.alumni    enable row level security;

-- Visitors (not logged in) may read ONLY published rows whose batch is published.
-- Admins may read and change everything.
drop policy if exists "public reads published batches" on public.batches;
create policy "public reads published batches" on public.batches
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins manage batches" on public.batches;
create policy "admins manage batches" on public.batches
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads published materials" on public.materials;
create policy "public reads published materials" on public.materials
  for select to anon, authenticated using (
    public.is_admin()
    or (published and exists (select 1 from public.batches b where b.id = batch_id and b.published))
  );
drop policy if exists "admins manage materials" on public.materials;
create policy "admins manage materials" on public.materials
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads published alumni" on public.alumni;
create policy "public reads published alumni" on public.alumni
  for select to anon, authenticated using (
    public.is_admin()
    or (published and exists (select 1 from public.batches b where b.id = batch_id and b.published))
  );
drop policy if exists "admins manage alumni" on public.alumni;
create policy "admins manage alumni" on public.alumni
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

alter table public.staff            enable row level security;
alter table public.donation_methods enable row level security;
alter table public.supporters       enable row level security;

drop policy if exists "public reads published staff" on public.staff;
create policy "public reads published staff" on public.staff
  for select to anon, authenticated using (
    public.is_admin()
    or (published and exists (select 1 from public.batches b where b.id = batch_id and b.published))
  );
drop policy if exists "admins manage staff" on public.staff;
create policy "admins manage staff" on public.staff
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads published donation methods" on public.donation_methods;
create policy "public reads published donation methods" on public.donation_methods
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins manage donation methods" on public.donation_methods;
create policy "admins manage donation methods" on public.donation_methods
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads published supporters" on public.supporters;
create policy "public reads published supporters" on public.supporters
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins manage supporters" on public.supporters;
create policy "admins manage supporters" on public.supporters
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- file storage ----------------------------------------------
-- Public buckets: anyone with a file's link can download it (that is what "publicly available" means),
-- but only admins can upload, replace or delete. File names contain random ids, so links can't be guessed.
insert into storage.buckets (id, name, public, file_size_limit)
values
  ('materials',     'materials',     true, 52428800),  -- 50 MB per file
  ('alumni-photos', 'alumni-photos', true,  5242880)   --  5 MB per photo
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit;

-- Storage needs to be able to "see" an object before it will replace or delete it, so admins (only) get read access
-- through the API. Public downloads use the bucket's public URL and do not depend on this policy.
drop policy if exists "admins read files" on storage.objects;
create policy "admins read files" on storage.objects
  for select to authenticated
  using (bucket_id in ('materials','alumni-photos') and public.is_admin());

drop policy if exists "admins upload files" on storage.objects;
create policy "admins upload files" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('materials','alumni-photos') and public.is_admin());

drop policy if exists "admins update files" on storage.objects;
create policy "admins update files" on storage.objects
  for update to authenticated
  using (bucket_id in ('materials','alumni-photos') and public.is_admin());

drop policy if exists "admins delete files" on storage.objects;
create policy "admins delete files" on storage.objects
  for delete to authenticated
  using (bucket_id in ('materials','alumni-photos') and public.is_admin());

-- ---------- starting data ---------------------------------------------
insert into public.batches (slug, name, year, summary, venue, start_date, published)
values (
  'cohort-1', 'Cohort 1', 2026,
  'Our first cohort — two weeks of Python and algorithms at the Kotebe University STEM Center.',
  'Kotebe University STEM Center, Addis Ababa',
  '2026-08-31', true
)
on conflict (slug) do nothing;

-- =====================================================================
-- AFTER you create your admin login (Authentication → Users → Add user),
-- make that user an admin by running this with THEIR email:
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'hascodersadmin@gmail.com';
--
-- =====================================================================
