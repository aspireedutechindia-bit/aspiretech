import { readVisit } from "@/lib/visit";
import { isFormConfigured, submitToWeb3Forms } from "@/lib/web3forms";

/** A form submission as the admin stores it (see src/lib/server/lead-input.ts). */
export type LeadPayload = {
  form: "apply" | "contact" | "alerts";
  name: string;
  phone: string;
  /** Empty for the WhatsApp alerts sign-up, which asks only for a name and number. */
  email: string;
  city?: string;
  course?: string;
  college?: string;
  quota?: string;
  exam?: string;
  location?: string;
  message?: string;
  /** Which form on the site, e.g. "Apply pop-up". */
  formLabel: string;
  botcheck: string;
};

async function saveLead(lead: LeadPayload) {
  const res = await fetch("/api/leads/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, ...readVisit(), page: window.location.pathname }),
  });
  if (!res.ok) throw new Error(`Lead not saved (${res.status})`);
}

/**
 * Sends a submission to both places at once: the admin's lead list (/api/leads/) and the
 * email notification (Web3Forms). It counts as sent if either one succeeds, so a lead is
 * never lost because one of them is down.
 */
export async function submitLead(
  lead: LeadPayload,
  email: { subject: string; fromName: string; fields: Record<string, string> },
) {
  const results = await Promise.allSettled([
    saveLead(lead),
    isFormConfigured
      ? submitToWeb3Forms(
          {
            subject: email.subject,
            fromName: email.fromName,
            replyTo: lead.email || "",
            botcheck: lead.botcheck,
          },
          email.fields,
        )
      : Promise.reject(new Error("Email not configured")),
  ]);
  if (!results.some((r) => r.status === "fulfilled")) {
    for (const r of results) if (r.status === "rejected") console.warn(r.reason);
    throw new Error("Submission failed");
  }
}
