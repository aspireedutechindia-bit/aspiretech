import "server-only";

import { neon } from "@neondatabase/serverless";

/**
 * One tiny query function for the whole app.
 *
 * - On Vercel: Neon Postgres, through `DATABASE_URL` (added by Vercel → Storage → Neon).
 * - On your computer without `DATABASE_URL`: PGlite, a real Postgres that runs inside Node
 *   and keeps its data in ./.data/pglite (git-ignored). Nothing to install.
 *
 * Every query is parameterised ($1, $2 …) — values never go into the SQL text.
 */
export type Query = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

const DATABASE_URL = process.env.DATABASE_URL?.trim() ?? "";
const ON_VERCEL = Boolean(process.env.VERCEL);

/** True when leads can be stored: a Neon URL is set, or we're running locally. */
export const isDatabaseConfigured = DATABASE_URL.length > 0 || !ON_VERCEL;

/**
 * Table definitions. Run once per server process. Every step is safe to repeat
 * (IF NOT EXISTS), and changes to existing tables only ever add columns, so live data is kept.
 */
const schema = [
  `CREATE TABLE IF NOT EXISTS admin_users (
    id               integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at       timestamptz NOT NULL DEFAULT now(),
    email            text NOT NULL UNIQUE,
    name             text NOT NULL,
    role             text NOT NULL DEFAULT 'counsellor',
    password_hash    text,
    active           boolean NOT NULL DEFAULT true,
    session_version  integer NOT NULL DEFAULT 1,
    last_login_at    timestamptz
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    form        text NOT NULL,
    name        text NOT NULL,
    phone       text NOT NULL,
    email       text NOT NULL,
    city        text,
    course      text,
    college     text,
    quota       text,
    exam        text,
    location    text,
    message     text,
    page        text,
    status      text NOT NULL DEFAULT 'new',
    notes       text NOT NULL DEFAULT '',
    follow_up   date,
    ip_hash     text
  )`,
  // Added Dec 2026: where the lead came from, who handles it, and repeat enquiries.
  // Guarded, so the table is only altered (and briefly locked) the first time.
  `IF NOT EXISTS (
     SELECT 1 FROM information_schema.columns
     WHERE table_schema = current_schema() AND table_name = 'leads' AND column_name = 'last_enquiry_at'
   ) THEN
    ALTER TABLE leads
      ADD COLUMN IF NOT EXISTS form_label      text,
      ADD COLUMN IF NOT EXISTS landing_page    text,
      ADD COLUMN IF NOT EXISTS source          text,
      ADD COLUMN IF NOT EXISTS referrer        text,
      ADD COLUMN IF NOT EXISTS utm_source      text,
      ADD COLUMN IF NOT EXISTS utm_medium      text,
      ADD COLUMN IF NOT EXISTS utm_campaign    text,
      ADD COLUMN IF NOT EXISTS phone_key       text,
      ADD COLUMN IF NOT EXISTS assigned_to     integer REFERENCES admin_users (id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS repeat_count    integer NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS last_enquiry_at timestamptz;
    UPDATE leads SET phone_key = right(regexp_replace(phone, '\\D', '', 'g'), 10);
    UPDATE leads SET last_enquiry_at = created_at;
  END IF`,
  `CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS leads_last_enquiry_idx ON leads (last_enquiry_at DESC)`,
  `CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status)`,
  `CREATE INDEX IF NOT EXISTS leads_ip_recent_idx ON leads (ip_hash, created_at)`,
  `CREATE INDEX IF NOT EXISTS leads_phone_key_idx ON leads (phone_key)`,
  `CREATE INDEX IF NOT EXISTS leads_assigned_idx ON leads (assigned_to)`,
  `CREATE TABLE IF NOT EXISTS lead_enquiries (
    id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    lead_id       integer NOT NULL REFERENCES leads (id) ON DELETE CASCADE,
    created_at    timestamptz NOT NULL DEFAULT now(),
    form          text NOT NULL,
    form_label    text,
    name          text NOT NULL,
    email         text NOT NULL,
    city          text,
    course        text,
    college       text,
    quota         text,
    exam          text,
    location      text,
    message       text,
    page          text,
    landing_page  text,
    source        text,
    referrer      text,
    utm_source    text,
    utm_medium    text,
    utm_campaign  text,
    ip_hash       text
  )`,
  `CREATE INDEX IF NOT EXISTS lead_enquiries_lead_idx ON lead_enquiries (lead_id, created_at)`,
  `CREATE INDEX IF NOT EXISTS lead_enquiries_ip_idx ON lead_enquiries (ip_hash, created_at)`,
  `CREATE TABLE IF NOT EXISTS login_attempts (
    id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ip_hash  text NOT NULL,
    at       timestamptz NOT NULL DEFAULT now(),
    ok       boolean NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS login_attempts_ip_idx ON login_attempts (ip_hash, at)`,
];

/** All of the above as one statement, so a cold start costs one round trip to the database. */
const schemaScript = `DO $schema$ BEGIN\n${schema.map((s) => `${s};`).join("\n")}\nEND $schema$`;

async function createQuery(): Promise<Query> {
  if (DATABASE_URL) {
    const sql = neon(DATABASE_URL);
    return async <T>(text: string, params: unknown[] = []) =>
      (await sql.query(text, params)) as T[];
  }
  if (ON_VERCEL) throw new Error("DATABASE_URL is not set");

  // Local development only. Ignored by the bundler, so PGlite never ships to Vercel.
  const { PGlite } = await import(/* turbopackIgnore: true */ "@electric-sql/pglite");
  const { mkdir } = await import("node:fs/promises");
  await mkdir("./.data", { recursive: true });
  const db = new PGlite("./.data/pglite");
  return async <T>(text: string, params: unknown[] = []) => (await db.query<T>(text, params)).rows;
}

async function connect(): Promise<Query> {
  const query = await createQuery();
  await query(schemaScript);
  return query;
}

// Kept on globalThis so the dev server's hot reload reuses one connection.
const globalForDb = globalThis as unknown as { aspireDb?: Promise<Query> };

/** The query function, connected and with tables ready. Throws if no database is configured. */
export function getDb(): Promise<Query> {
  if (!isDatabaseConfigured) return Promise.reject(new Error("Database not configured"));
  globalForDb.aspireDb ??= connect().catch((error: unknown) => {
    globalForDb.aspireDb = undefined; // try again on the next request
    throw error;
  });
  return globalForDb.aspireDb;
}
