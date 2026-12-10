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

/** Table definitions. Run once per server process (CREATE … IF NOT EXISTS is a no-op later). */
const schema = [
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
  `CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status)`,
  `CREATE INDEX IF NOT EXISTS leads_ip_recent_idx ON leads (ip_hash, created_at)`,
  `CREATE TABLE IF NOT EXISTS login_attempts (
    id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ip_hash  text NOT NULL,
    at       timestamptz NOT NULL DEFAULT now(),
    ok       boolean NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS login_attempts_ip_idx ON login_attempts (ip_hash, at)`,
];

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
  for (const statement of schema) await query(statement);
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
