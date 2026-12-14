import { NextResponse } from "next/server";

import { clientIp } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";
import { leadInputSchema } from "@/lib/server/lead-input";
import { hashIp, insertLead, recentLeadsFrom } from "@/lib/server/leads";

/** Saves an apply, contact or WhatsApp-alerts form submission as a lead for the admin. */

const MAX_BODY_BYTES = 16 * 1024;
const MAX_PER_WINDOW = 5;
const WINDOW_MINUTES = 10;

const json = (body: object, status = 200) => NextResponse.json(body, { status });

export async function POST(request: Request) {
  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ error: "forbidden" }, 403);

  if (!isDatabaseConfigured) return json({ error: "not-configured" }, 503);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "too-large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid" }, 400);
  }
  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) return json({ error: "invalid" }, 400);
  if (parsed.data.form !== "alerts" && !parsed.data.email) return json({ error: "invalid" }, 400);

  // Honeypot filled in: a bot. Pretend it worked and store nothing.
  if (parsed.data.botcheck) return json({ ok: true });

  try {
    const ipHash = hashIp(await clientIp());
    if ((await recentLeadsFrom(ipHash, WINDOW_MINUTES)) >= MAX_PER_WINDOW) {
      return json({ error: "too-many" }, 429);
    }
    await insertLead(parsed.data, ipHash);
    // Same answer for a new lead and a repeat enquiry: the visitor doesn't need to know.
    return json({ ok: true }, 201);
  } catch (error) {
    console.error("Saving lead failed:", error);
    return json({ error: "server" }, 500);
  }
}
