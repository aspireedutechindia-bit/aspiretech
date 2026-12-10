import "server-only";

import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import type { Role } from "@/lib/lead-meta";
import { getDb } from "@/lib/server/db";

/**
 * Team accounts for the admin. The owner (ADMIN_EMAIL / ADMIN_PASSWORD in the environment)
 * always exists and is always an admin; everyone else is added on the Team page.
 */

export type TeamMember = {
  id: number;
  email: string;
  name: string;
  role: Role;
  active: boolean;
  created_at: string;
  last_login_at: string | null;
  open_leads: number;
  total_leads: number;
  owner: boolean;
};

export type UserRow = {
  id: number;
  email: string;
  name: string;
  role: Role;
  active: boolean;
  session_version: number;
  password_hash: string | null;
};

// scrypt with N=2^15, r=8, p=1: ~50 ms per check, 32 MiB of memory.
const N = 32768;
const R = 8;
const P = 1;
const KEYLEN = 32;
const MAXMEM = 64 * 1024 * 1024;

const derive = (password: string, salt: Buffer, n = N, r = R, p = P) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, KEYLEN, { N: n, r, p, maxmem: MAXMEM }, (err, key) =>
      err ? reject(err) : resolve(key),
    ),
  );

/** "scrypt$N$r$p$salt$hash" (salt and hash in base64). */
export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${key.toString("base64")}`;
}

/** Always does the full work, even for a missing hash, so timing doesn't reveal unknown emails. */
export async function verifyPassword(password: string, stored: string | null) {
  const parts = stored?.split("$") ?? [];
  if (parts.length !== 6 || parts[0] !== "scrypt") {
    await derive(password, randomBytes(16));
    return false;
  }
  const [, n, r, p, salt, hash] = parts;
  const expected = Buffer.from(hash, "base64");
  const actual = await derive(
    password,
    Buffer.from(salt, "base64"),
    Number(n),
    Number(r),
    Number(p),
  );
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export const MIN_PASSWORD = 10;

const normEmail = (email: string) => email.trim().toLowerCase();

export async function findUserByEmail(email: string) {
  const query = await getDb();
  const [row] = await query<UserRow>(
    `SELECT id, email, name, role, active, session_version, password_hash
     FROM admin_users WHERE email = $1`,
    [normEmail(email)],
  );
  return row ?? null;
}

export async function findUserById(id: number) {
  const query = await getDb();
  const [row] = await query<UserRow>(
    `SELECT id, email, name, role, active, session_version, password_hash
     FROM admin_users WHERE id = $1`,
    [id],
  );
  return row ?? null;
}

/**
 * The owner's row (created on first sign-in), so leads can be assigned to the owner too.
 * The password stays in the environment: the row never holds one.
 */
export async function ensureOwner(email: string) {
  const query = await getDb();
  const [row] = await query<UserRow>(
    `INSERT INTO admin_users (email, name, role, password_hash, active)
     VALUES ($1, 'Owner', 'admin', NULL, true)
     ON CONFLICT (email) DO UPDATE SET role = 'admin', active = true, password_hash = NULL
     RETURNING id, email, name, role, active, session_version, password_hash`,
    [normEmail(email)],
  );
  return row;
}

export async function recordLogin(id: number) {
  const query = await getDb();
  await query(`UPDATE admin_users SET last_login_at = now() WHERE id = $1`, [id]);
}

const utc = (col: string, as: string) =>
  `to_char(${col} AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS ${as}`;

/** Everyone on the team, with how many leads each holds. Owner first, then by name. */
export async function listTeam(ownerEmail: string, openStatuses: readonly string[]) {
  const query = await getDb();
  const rows = await query<Omit<TeamMember, "owner">>(
    `SELECT u.id, u.email, u.name, u.role, u.active, ${utc("u.created_at", "created_at")},
       ${utc("u.last_login_at", "last_login_at")},
       count(l.id) FILTER (WHERE l.status = ANY($1::text[]))::int AS open_leads,
       count(l.id)::int AS total_leads
     FROM admin_users u LEFT JOIN leads l ON l.assigned_to = u.id
     GROUP BY u.id ORDER BY u.email = $2 DESC, u.active DESC, lower(u.name)`,
    [openStatuses, normEmail(ownerEmail)],
  );
  return rows.map((r) => ({ ...r, owner: r.email === normEmail(ownerEmail) }));
}

/** Active team members leads can be assigned to. */
export async function assignableUsers() {
  const query = await getDb();
  return query<{ id: number; name: string; email: string; role: Role }>(
    `SELECT id, name, email, role FROM admin_users WHERE active ORDER BY lower(name)`,
  );
}

export async function createUser(input: {
  email: string;
  name: string;
  role: Role;
  password: string;
}) {
  const query = await getDb();
  const passwordHash = await hashPassword(input.password);
  const rows = await query<{ id: number }>(
    `INSERT INTO admin_users (email, name, role, password_hash)
     VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING RETURNING id`,
    [normEmail(input.email), input.name.trim(), input.role, passwordHash],
  );
  return rows[0]?.id ?? null;
}

/** Name, role and active flag. Turning someone off or changing their role signs them out. */
export async function updateUser(
  id: number,
  changes: { name: string; role: Role; active: boolean },
) {
  const query = await getDb();
  await query(
    `UPDATE admin_users SET name = $2, role = $3, active = $4,
       session_version = session_version + CASE WHEN role <> $3 OR active <> $4 THEN 1 ELSE 0 END
     WHERE id = $1`,
    [id, changes.name.trim(), changes.role, changes.active],
  );
}

/** New password; signs the person out everywhere else. */
export async function setPassword(id: number, password: string) {
  const query = await getDb();
  const passwordHash = await hashPassword(password);
  const [row] = await query<{ session_version: number }>(
    `UPDATE admin_users SET password_hash = $2, session_version = session_version + 1
     WHERE id = $1 RETURNING session_version`,
    [id, passwordHash],
  );
  return row?.session_version ?? null;
}

/** Removes an account. Their leads become unassigned (nothing is lost). */
export async function deleteUser(id: number) {
  const query = await getDb();
  await query(`DELETE FROM admin_users WHERE id = $1`, [id]);
}
