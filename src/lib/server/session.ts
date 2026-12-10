import { jwtVerify, SignJWT } from "jose";

/**
 * Admin session: a signed token (HS256, SESSION_SECRET) in an httpOnly cookie.
 * Edge-safe (no Node APIs), so src/proxy.ts can use it too.
 */
export const SESSION_COOKIE = "aspire_admin";
export const SESSION_DAYS = 7;

const secret = process.env.SESSION_SECRET ?? "";

/** The secret must be long enough to be unguessable (openssl rand -base64 32). */
export const hasSessionSecret = secret.length >= 32;

const key = () => new TextEncoder().encode(secret);

export async function signSession(email: string) {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(key());
}

/** The admin's email if the token is valid and unexpired, else null. */
export async function verifySession(token: string | undefined) {
  if (!token || !hasSessionSecret) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return payload.role === "admin" && typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}
