/**
 * First touch of a visit — where the visitor came from and the first page they saw — kept in
 * sessionStorage (this tab only, gone when it closes) and sent along with a form, so the
 * admin can show "Landed on … · Source: Google". No cookies, nothing sent anywhere else.
 */
const KEY = "aspire_visit";

export type Visit = {
  landingPage: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  adClick?: "google" | "microsoft" | "meta";
};

const clip = (v: string | null, max: number) =>
  v ? v.trim().slice(0, max) || undefined : undefined;

/** Call once per page load. A new outside referrer or campaign link starts a new visit. */
export function recordVisit() {
  try {
    const params = new URLSearchParams(window.location.search);
    let referrer: string | undefined;
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      // Only the site's address, never the full link (it can carry personal details).
      if (ref && ref.host !== window.location.host) referrer = ref.origin;
    } catch {}
    const adClick =
      params.has("gclid") || params.has("gbraid") || params.has("wbraid")
        ? "google"
        : params.has("msclkid")
          ? "microsoft"
          : params.has("fbclid")
            ? "meta"
            : undefined;
    const tagged = params.has("utm_source") || adClick !== undefined;
    if (sessionStorage.getItem(KEY) && !referrer && !tagged) return;

    const visit: Visit = {
      landingPage: window.location.pathname.slice(0, 300),
      referrer,
      utmSource: clip(params.get("utm_source"), 100),
      utmMedium: clip(params.get("utm_medium"), 100),
      utmCampaign: clip(params.get("utm_campaign"), 150),
      adClick,
    };
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Storage blocked (private mode, settings): the lead is still saved, just without a source.
  }
}

export function readVisit(): Partial<Visit> {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Visit) : {};
  } catch {
    return {};
  }
}
