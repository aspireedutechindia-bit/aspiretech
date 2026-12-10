import "server-only";

import type { LeadInput } from "@/lib/server/lead-input";

/** Host of a referrer address, without "www." — or null when it isn't a valid web address. */
export function referrerHost(referrer: string | undefined) {
  if (!referrer) return null;
  try {
    const url = new URL(referrer);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}

const bySourceName: [RegExp, string][] = [
  [/^(google|gads|adwords)/, "Google"],
  [/^(ig|insta)/, "Instagram"],
  [/^(fb|facebook|meta)/, "Facebook"],
  [/^(wa|whatsapp)/, "WhatsApp"],
  [/^(yt|youtube)/, "YouTube"],
  [/^(bing|microsoft)/, "Bing"],
  [/^(linkedin|li$)/, "LinkedIn"],
  [/^(chatgpt|openai|perplexity|gemini|claude|copilot)/, "AI assistant"],
  [/^(email|newsletter|mail)/, "Email"],
];

/** Checked in order: the more specific Google and Microsoft hosts come first. */
const byHost: [RegExp, string][] = [
  [/(^|\.)(mail\.google\.com|outlook\.(live|office)\.com|mail\.yahoo\.com)$/, "Email"],
  [
    /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|claude\.ai|copilot\.microsoft\.com)$/,
    "AI assistant",
  ],
  [/(^|\.)google\.[a-z.]+$/, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)(instagram\.com|ig\.me)$/, "Instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, "Facebook"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(duckduckgo\.com|yahoo\.com|ecosia\.org|yandex\.[a-z]+|baidu\.com)$/, "Other search"],
];

/**
 * Turns the visit's first touch into one plain label for the admin:
 * campaign tags win, then ad clicks, then the referring site; nothing at all is "Direct".
 * (WhatsApp and many apps don't pass a referrer, so their visitors also show as Direct
 * unless the shared link carries ?utm_source=whatsapp.)
 */
export function classifySource(
  input: Pick<LeadInput, "utmSource" | "utmMedium" | "adClick">,
  host: string | null,
) {
  const utm = input.utmSource?.trim().toLowerCase();
  const paid = /^(cpc|ppc|paid|ads?)$/.test(input.utmMedium?.trim().toLowerCase() ?? "");
  if (input.adClick === "google") return "Google Ads";
  if (utm) {
    const named = bySourceName.find(([re]) => re.test(utm))?.[1];
    if (named === "Google" && paid) return "Google Ads";
    if (named) return named;
  }
  if (input.adClick === "meta") return "Facebook";
  if (input.adClick === "microsoft") return "Bing";
  if (host) {
    if (host === "aspireedutech.in" || host.endsWith(".aspireedutech.in")) return "Direct";
    return byHost.find(([re]) => re.test(host))?.[1] ?? "Referral";
  }
  return utm ? "Referral" : "Direct";
}
