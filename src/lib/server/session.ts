import { jwtVerify, SignJWT } from "jose";

/**
 * Admin session: a signed token (HS256, SESSION_SECRET) in an httpOnly cookie.
 * It names the team member's id and their session version; bumping the version in the
 * database (new password, role change, account turned off) ends their other sessions.
 * Edge-safe (no Node APIs), so src/proxy.ts can use it too.
 */
export const SESSION_COOKIE = "aspire_admin";
export const SESSION_DAYS = 7;

const secret = process.env.SESSION_SECRET ?? "";

/** The secret must be long enough to be unguessable (openssl rand -base64 32). */
export const hasSessionSecret = secret.length >= 32;

const key = () => new TextEncoder().encode(secret);

export type SessionClaims = { userId: number; version: number };

export async function signSession({ userId, version }: SessionClaims) {
  return new SignJWT({ kind: "team", sv: version })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(key());
}

/** The token's claims if it is valid and unexpired, else null. */
export async function verifySession(token: string | undefined): Promise<SessionClaims | null> {
  if (!token || !hasSessionSecret) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    const userId = Number(payload.sub);
    if (payload.kind !== "team" || !Number.isInteger(userId) || userId < 1) return null;
    if (typeof payload.sv !== "number") return null;
    return { userId, version: payload.sv };
  } catch {
    return null;
  }
}
