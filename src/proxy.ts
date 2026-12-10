import { type NextRequest, NextResponse } from "next/server";

import { SESSION_COOKIE, verifySession } from "@/lib/server/session";

/**
 * Sends signed-out visitors from /admin/… to the login page before any page work starts.
 * This is only the first gate: every admin page, action and download checks again
 * (requireAdmin in src/lib/server/auth.ts).
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith("/admin/login")) return NextResponse.next();

  const signedIn = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (signedIn) return NextResponse.next();

  const login = new URL("/admin/login/", request.url);
  const back = pathname + search;
  if (back !== "/admin/") login.searchParams.set("next", back);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
