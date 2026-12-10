import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { getDb, isDatabaseConfigured } from "@/lib/server/db";
import { hashIp } from "@/lib/server/leads";
import {
  hasSessionSecret,
  SESSION_COOKIE,
  SESSION_DAYS,
  signSession,
  verifySession,
} from "@/lib/server/session";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

/** What's still missing before the admin can be used (shown on the login page). */
export function adminSetupProblems() {
  const problems: string[] = [];
  if (!ADMIN_EMAIL) problems.push("ADMIN_EMAIL is not set.");
  if (ADMIN_PASSWORD.length < 10)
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

/**
 * Checks the email and password. After 8 wrong tries from one IP in 15 minutes, further
 * tries are refused until the window passes.
 */
export async function checkLogin(email: string, password: string) {
  if (adminSetupProblems().length > 0) return "not-configured" as const;

  const ipHash = hashIp(await clientIp());
  const query = await getDb();
  const [recent] = await query<{ n: number }>(
    `SELECT count(*)::int AS n FROM login_attempts
     WHERE ip_hash = $1 AND NOT ok AND at > now() - make_interval(mins => $2)`,
    [ipHash, LOCKOUT_MINUTES],
  );
  if (recent.n >= MAX_FAILURES) return "locked" as const;

  // Both checks always run, so a wrong email takes as long as a wrong password.
  const emailOk = safeEqual(email.trim().toLowerCase(), ADMIN_EMAIL);
  const passwordOk = safeEqual(password, ADMIN_PASSWORD);
  const ok = emailOk && passwordOk;

  await query(`INSERT INTO login_attempts (ip_hash, ok) VALUES ($1, $2)`, [ipHash, ok]);
  // Keep the table small.
  await query(`DELETE FROM login_attempts WHERE at < now() - interval '30 days'`);
  return ok ? ("ok" as const) : ("wrong" as const);
}

export async function startSession() {
  const token = await signSession(ADMIN_EMAIL);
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

/** The signed-in admin's email, or null. Cached for the length of one request. */
export const currentAdmin = cache(async () => {
  const store = await cookies();
  const email = await verifySession(store.get(SESSION_COOKIE)?.value);
  // A token signed for an old ADMIN_EMAIL stops working when the email changes.
  return email && email === ADMIN_EMAIL ? email : null;
});

/**
 * The real access check. Every admin page, server action and route handler calls this
 * (the proxy redirect is only a convenience).
 */
export async function requireAdmin() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login/");
  return email;
}
