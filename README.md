# HAS Coders — website

The official site for **HAS Coders**, the free, student-led Python & algorithms bootcamp for Ethiopian high school students, built by AddisCoder graduates.

- **Look & feel:** follows the ETKNOCS design system — Ethiopian green `#0b6e4f`, gold `#f4b400`, red `#c62828`, Outfit headings + Inter body, frosted navbar, hashtag hero slider, gold dash-dot-dash section headings, dark mode.
- **Content structure:** covers everything AddisCoder's site has — About, Alumni, Apply (students + teaching assistants), Donate/Support, Staff, History, Photos and a per-year Syllabus — rewritten for HAS Coders.
- **Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · React Router · Framer Motion · lucide-react. Fonts are self-hosted (no Google Fonts request).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the production build locally
```

## Where to edit things

You normally never need to touch a component. Almost everything lives in two folders:

| What | File |
| --- | --- |
| Email, Telegram, social links, venue, **applications link**, **next-cohort date** | `src/config/site.ts` |
| Syllabus (weeks → days → Part A / Part B, resource links) | `src/data/syllabus.ts` |
| Announcements / blog posts (newest first) | `src/data/updates.ts` |
| Gallery albums and photos | `src/data/gallery.ts` (put images in `public/images/`) |
| Team / staff per cohort | `src/data/team.ts` (photos in `public/images/team/`) |
| Alumni table + home-page testimonials | `src/data/alumni.ts` (photos in `public/images/alumni/`) |
| FAQ | `src/data/faq.ts` |
| "Our Journey & Goals" timeline | `src/data/timeline.ts` |
| What-you'll-learn pillars | `src/data/learning.ts` |

### Things to fill in / confirm before launch

1. **Team** (`team.ts`) and **Alumni** (`alumni.ts`) are empty on purpose — the pages show a friendly "coming soon" state until you add real people (with their permission).
2. **Syllabus Days 4–10** are an *outline*: Days 1–3 come from your recap post; the rest is a planned path and shows a small **Outline** tag. Edit the text and change `status: 'outline'` to `'taught'` to remove the tag.
3. **Social links** — add LinkedIn / Instagram / Facebook / YouTube URLs in `site.ts`; icons then appear in the footer and Contact page automatically.
4. **Impact stories** — add real quotes to `testimonials` in `alumni.ts`; the section appears on the home page only once there is at least one.
5. The story / mission / values copy was drafted from your announcements — please read it once and adjust the wording to your voice.

### When the next cohort opens

In `src/config/site.ts`:

```ts
applyUrl: 'https://…your application form…',   // the Apply page switches from "register interest" to "Apply now"
nextCohort: {
  label: 'Summer 2027',
  startDate: '2027-08-30T08:30:00+03:00',      // shows a live countdown on Home + Apply
  status: 'Applications are open',
},
```

Then add a post to the top of `src/data/updates.ts`, and (when ready) the 2027 syllabus in `syllabus.ts`.

## Forms

The site has no server, so forms work in one of two ways:

- **Default:** submitting opens the visitor's email app with the message pre-filled to `hascodersadmin@gmail.com`.
- **Recommended:** create a free form endpoint (Formspree, Getform, a Google Apps Script, …), copy `.env.example` to `.env` and set `VITE_FORMS_ENDPOINT=https://…`. Every form (contact, student interest, volunteer, newsletter) then POSTs JSON there and shows an in-page confirmation. Forms include a hidden honeypot field against spam bots.

## Deploy

Any static host works. On **Vercel** or **Netlify**: import the repo, build command `npm run build`, output directory `dist`. `vercel.json` and `public/_redirects` already handle client-side routing so deep links like `/syllabus` don't 404.

## Project layout

```
public/            logo (SVG + PNG), favicons, OG image, class photos (WebP)
src/
  config/site.ts   contact details + cohort status
  data/            all editable content
  components/
    layout/        Navbar, Footer, theme toggle, back-to-top
    sections/      Home sections (hero slider, stats, next cohort, gallery, …)
    ui/            Card, Button, SectionHeading, PageHero, Timeline, CodeWindow, form fields …
  pages/           one file per route
```

---

## Admin panel (course materials + alumni per batch)

The public site stays a fast static site. Course materials, batches and alumni live in a free
[Supabase](https://supabase.com) project, and the team manages them at **`/admin`** (e.g. `https://yoursite.com/admin`).
Visitors only ever see rows marked **Public**; only people you add as admins can change anything (enforced by the database, not just the UI).

### One-time setup (~10 minutes)

1. Create a free project at supabase.com. Pick a region close to Ethiopia (e.g. Frankfurt / EU).
2. **SQL Editor → New query →** paste all of [`supabase/schema.sql`](supabase/schema.sql) → **Run**. This creates the tables, security rules and the two file buckets.
3. **Authentication → Providers → Email:** keep Email on, and **turn OFF “Allow new users to sign up”** (so strangers can’t create accounts).
4. **Authentication → Users → Add user:** create each teacher’s login (email + a strong password, tick “Auto confirm”).
5. **Make them admins** — SQL Editor, run once per person:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'teacher@example.com';
   ```
6. **Project settings → API:** copy the *Project URL* and the *anon public* key.
   - Locally: copy `.env.example` to `.env` and fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - On Vercel: **Settings → Environment Variables**, add the same two, then redeploy.
   - Never use the `service_role` key anywhere in this project.
7. Open `/admin`, sign in, and add content.

### Day-to-day use

| Tab | What you do |
| --- | --- |
| **Batches** | Create a batch (e.g. “Cohort 2 · 2027”). “Cohort 1” is created for you. A hidden batch hides all of its materials and alumni. |
| **Course materials** | Pick a batch → *Add material*: title, type, day, then upload a file (≤ 50 MB) **or** paste a link (YouTube, Drive, GitHub). Toggle **Public/Hidden** any time. |
| **Team** | Pick a batch → *Add team member*: name, role (Instructor / Teaching Assistant / Organizer / Guest Speaker), school or company, photo, optional profile link. The public Team page shows one tab per year, grouped by role, like AddisCoder’s “2026 Staff”. Many of our team are still students — the form asks you to confirm they agreed to be shown. |
| **Alumni** | Pick a batch → *Add student*: name, hometown, school, story, optional photo. Students are minors — get the student’s **and a parent/guardian’s** OK before making anyone public (the form asks you to confirm). |
| **Donations** | **Ways to give**: add each verified bank account, mobile-money number or payment link (donors get a copy button). **Supporters**: add the people and organizations you want to thank publicly (only with their OK). Until a way to give is published, the Donate page tells people to contact you. |

Public pages: `/materials` and `/materials/<batch-slug>` (materials, grouped by day, filterable by type), `/alumni` (students grouped by batch), `/team` (staff by year) and `/donate`.

> Already ran `schema.sql` before? Run the updated file again — it only adds what’s missing and never deletes data.

### Good to know

- Uploaded files are served from public buckets with random names: anyone with a link can download them (that’s the point), but they can’t be listed or changed.
- Supabase free tier: 1 GB file storage, 500 MB database — plenty for slides and PDFs. Large videos belong on YouTube; paste the link.
- Free projects pause after ~1 week of **no activity**; visiting `/materials` counts as activity, and you can un-pause from the dashboard. Consider the Pro plan if the site must never sleep.
- Lost a password? Reset it under Authentication → Users. To remove an admin: `delete from public.admins where user_id = '…';`
- If the Supabase variables are missing, the site still works: Materials and Alumni show a friendly “coming soon” state and `/admin` explains what to set up.

---

## Test everything locally (real Postgres, no cloud account needed)

`npm run db:start` runs a complete copy of the production backend on your computer — **real PostgreSQL** plus the same login, file-storage and API layers — in Docker. The website and `/admin` then work exactly as they will online, with nothing “coming soon”.

**You need:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

```bash
npm install
npm run db:start     # first run downloads ~2 GB of images (5–10 min); later starts take seconds
npm run db:seed      # creates the local admin login + clearly-labelled "Demo" content
npm run dev          # http://localhost:5173
```

| | |
| --- | --- |
| Admin login (local only) | `admin@hascoders.local` / `admin12345` → <http://localhost:5173/admin> |
| Browse every table | Supabase Studio → <http://127.0.0.1:54323> |
| Postgres connection | `postgresql://postgres:postgres@127.0.0.1:54322/postgres` (use any SQL client, e.g. DBeaver, pgAdmin, `psql`) |

Other commands: `npm run db:stop` (keeps data), `npm run db:reset` (wipes and re-applies `supabase/schema.sql`, then run `db:seed` again), `npm run db:status`.

How it fits together
- `supabase/schema.sql` is the **single source of truth**. It is copied into `supabase/migrations/` automatically before every start/reset (that folder is generated and git-ignored).
- `npm run db:start` writes `.env.development.local` with the local URL and key. Only `npm run dev` reads that file, so a production build can never point at your local database.
- The seed script refuses to run against anything except `localhost`, and all demo rows say “Demo”. Never copy them to production — delete them in `/admin` or run `db:reset`.
- Changed the schema? Edit `supabase/schema.sql`, run `npm run db:reset` locally, and paste the new file into the hosted SQL Editor when you deploy (it is safe to re-run).
