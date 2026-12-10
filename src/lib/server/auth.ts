import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import type { Viewer } from "@/lib/lead-meta";
import { getDb, isDatabaseConfigured } from "@/lib/server/db";
import { hashIp } from "@/lib/server/leads";
import {
  hasSessionSecret,
  SESSION_COOKIE,
  SESSION_DAYS,
  signSession,
  verifySession,
} from "@/lib/server/session";
import {
  ensureOwner,
  findUserByEmail,
  findUserById,
  recordLogin,
  type UserRow,
  verifyPassword,
} from "@/lib/server/users";

/** The owner account: set in the environment, always an admin, can't be removed. */
export const OWNER_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
const OWNER_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

/** What's still missing before the admin can be used (shown on the login page). */
export function adminSetupProblems() {
  const problems: string[] = [];
  if (!OWNER_EMAIL) problems.push("ADMIN_EMAIL is not set.");
  if (OWNER_PASSWORD.length < 10)
    problems.push("ADMIN_PASSWORD is missing or shorter than 10 characters.");
  if (!hasSessionSecret) problems.push("SESSION_SECRET is missing or shorter than 32 characters.");
  if (!isDatabaseConfigured)
    problems.push("DATABASE_URL is not set (add Neon in Vercel → Storage).");
  return problems;
}

/** Constant-time comparison, so response timing can't reveal how much of a guess was right. */
function safeEqual(a: string, b: string) {
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(a), digest(b));
}

export async function clientIp() {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

const MAX_FAILURES = 8;
const LOCKOUT_MINUTES = 15;

type LoginResult =
  | { result: "not-configured" }
  | { result: "locked" }
  | { result: "wrong" }
  | { result: "ok"; user: UserRow };

/**
 * Checks an email and password: the owner's from the environment, or a team member's from
 * the database. After 8 wrong tries from one IP in 15 minutes, further tries are refused
 * until the window passes.
 */
export async function checkLogin(email: string, password: string): Promise<LoginResult> {
  if (adminSetupProblems().length > 0) return { result: "not-configured" };

  const ipHash = hashIp(await clientIp());
  const query = await getDb();
  const [recent] = await query<{ n: number }>(
    `SELECT count(*)::int AS n FROM login_attempts
     WHERE ip_hash = $1 AND NOT ok AND at > now() - make_interval(mins => $2)`,
    [ipHash, LOCKOUT_MINUTES],
  );
  if (recent.n >= MAX_FAILURES) return { result: "locked" };

  const isOwner = safeEqual(email.trim().toLowerCase(), OWNER_EMAIL);
  const member = isOwner ? null : await findUserByEmail(email);
  // The password hash check always runs (on a dummy for unknown emails and the owner), so
  // every attempt takes about as long and timing doesn't reveal which emails exist.
  const memberOk = await verifyPassword(password, member?.password_hash ?? null);
  const ownerOk = isOwner && safeEqual(password, OWNER_PASSWORD);

  let user: UserRow | null = null;
  if (ownerOk) user = await ensureOwner(OWNER_EMAIL);
  else if (memberOk && member?.active) user = member;

  await query(`INSERT INTO login_attempts (ip_hash, ok) VALUES ($1, $2)`, [ipHash, Boolean(user)]);
  // Keep the table small.
  await query(`DELETE FROM login_attempts WHERE at < now() - interval '30 days'`);
  if (!user) return { result: "wrong" };
  await recordLogin(user.id);
  return { result: "ok", user };
}

export async function startSession(user: { id: number; session_version: number }) {
  const token = await signSession({ userId: user.id, version: user.session_version });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function endSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/**
 * The signed-in team member, or null. Checked against the database on every request, so a
 * removed or turned-off account, or a changed password, ends the session straight away.
 * Cached for the length of one request.
 */
export const currentAdmin = cache(async (): Promise<Viewer | null> => {
  if (adminSetupProblems().length > 0) return null;
  const store = await cookies();
  const claims = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!claims) return null;
  let user: UserRow | null;
  try {
    user = await findUserById(claims.userId);
  } catch (error) {
    console.error("Session check failed:", error);
    return null;
  }
  if (!user || !user.active || user.session_version !== claims.version) return null;

  const owner = user.email === OWNER_EMAIL;
  // A member without a password is a former owner (ADMIN_EMAIL changed since): no access.
  if (!owner && !user.password_hash) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: owner ? "admin" : user.role,
    owner,
  };
});

/**
 * The real access check. Every admin page, server action and route handler calls this
 * (the proxy redirect is only a convenience).
 */
export async function requireAdmin() {
  const viewer = await currentAdmin();
  if (!viewer) redirect("/admin/login/");
  return viewer;
}

/** Like requireAdmin, for admin-role pages and actions (team, delete, assign, export). */
export async function requireAdminRole() {
  const viewer = await requireAdmin();
  if (viewer.role !== "admin") redirect("/admin/");
  return viewer;
}
