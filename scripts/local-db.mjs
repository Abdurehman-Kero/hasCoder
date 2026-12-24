#!/usr/bin/env node
/**
 * Local database (real Postgres + the same auth / storage / API layer as production, via Docker).
 *
 *   npm run db:start    start it (first run downloads images, ~5-10 min) and write .env.development.local
 *   npm run db:seed     create a local admin login + clearly-labelled DEMO content
 *   npm run db:reset    wipe the local DB and re-apply supabase/schema.sql   (then run db:seed again)
 *   npm run db:status   show URLs, keys and the Postgres connection string
 *   npm run db:stop     stop the containers (data is kept)
 *
 * supabase/schema.sql is the single source of truth: it is copied into supabase/migrations/ before every start/reset.
 */
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const run = (args, opts = {}) => spawnSync('npx', ['supabase', ...args], { cwd: root, shell: true, encoding: 'utf8', ...opts })

function sync() {
  mkdirSync(join(root, 'supabase', 'migrations'), { recursive: true })
  copyFileSync(join(root, 'supabase', 'schema.sql'), join(root, 'supabase', 'migrations', '20260101000000_init.sql'))
}

function dockerUp() {
  const r = spawnSync('docker', ['info'], { encoding: 'utf8', shell: true })
  if (r.status !== 0) {
    console.error('\n✖ Docker is not running. Open Docker Desktop, wait until it says "Engine running", then try again.\n')
    process.exit(1)
  }
}

function status() {
  const r = run(['status', '-o', 'env'])
  if (r.status !== 0) return null
  const env = {}
  for (const line of r.stdout.split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)="?(.*?)"?$/)
    if (m) env[m[1]] = m[2]
  }
  return env
}

function writeEnv(env) {
  const url = env.API_URL
  const anon = env.ANON_KEY || env.PUBLISHABLE_KEY
  if (!url || !anon) return console.warn('Could not read API_URL / ANON_KEY from `supabase status`.')
  // .env.development.local is only loaded by `npm run dev` — a production build never sees it.
  writeFileSync(join(root, '.env.development.local'), `# written by npm run db:start — local Supabase only\nVITE_SUPABASE_URL=${url}\nVITE_SUPABASE_ANON_KEY=${anon}\n`)
  console.log(`\n✔ Wrote .env.development.local  (site will use ${url})`)
}

const cmd = process.argv[2]
switch (cmd) {
  case 'start': {
    dockerUp()
    sync()
    const r = run(['start', '-x', 'realtime,edge-runtime,logflare,vector,supavisor,imgproxy,mailpit'], { stdio: 'inherit' })
    if (r.status !== 0) process.exit(r.status ?? 1)
    const env = status()
    if (env) {
      writeEnv(env)
      console.log(`
  Site (dev):      npm run dev  →  http://localhost:5173
  Admin:           http://localhost:5173/admin
  DB viewer:       ${env.STUDIO_URL ?? 'http://127.0.0.1:54323'}   (Supabase Studio — browse every table)
  Postgres URL:    ${env.DB_URL ?? 'postgresql://postgres:postgres@127.0.0.1:54322/postgres'}

  Next:  npm run db:seed   (creates the local admin login + demo content)`)
    }
    break
  }
  case 'stop':
    process.exit(run(['stop'], { stdio: 'inherit' }).status ?? 0)
  case 'reset': {
    dockerUp()
    sync()
    process.exit(run(['db', 'reset'], { stdio: 'inherit' }).status ?? 0)
  }
  case 'status': {
    const r = run(['status'], { stdio: 'inherit' })
    process.exit(r.status ?? 0)
  }
  case 'seed': {
    const env = status()
    if (!env) {
      console.error('\n✖ The local database is not running. Run: npm run db:start\n')
      process.exit(1)
    }
    const { seed } = await import('./local-seed.mjs')
    await seed({ url: env.API_URL, serviceKey: env.SERVICE_ROLE_KEY || env.SECRET_KEY })
    break
  }
  default:
    console.log('Usage: node scripts/local-db.mjs <start|stop|reset|status|seed>')
    process.exit(cmd ? 1 : 0)
}
