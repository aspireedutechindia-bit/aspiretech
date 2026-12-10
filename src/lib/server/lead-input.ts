import "server-only";

import { z } from "zod/mini";

const text = (max: number) => z.optional(z.string().check(z.trim(), z.maxLength(max)));

/** What /api/leads/ accepts. Mirrors the apply and contact form schemas, with hard limits. */
export const leadInputSchema = z.object({
  form: z.enum(["apply", "contact"]),
  name: z.string().check(z.trim(), z.minLength(2), z.maxLength(120)),
  phone: z.string().check(z.trim(), z.regex(/^\+?[\d\s()-]{8,18}$/)),
  email: z.string().check(z.trim(), z.maxLength(200), z.email()),
  city: text(120),
  course: text(120),
  college: text(200),
  quota: text(120),
  exam: text(200),
  location: text(120),
  message: text(1500),
  page: text(200),
  /** Which form on the site: "Apply pop-up", "Contact page" … */
  formLabel: text(80),
  /** First touch of the visit (src/lib/traffic-source.ts). */
  landingPage: text(300),
  referrer: text(300),
  utmSource: text(100),
  utmMedium: text(100),
  utmCampaign: text(150),
  /** A Google / Microsoft / Meta ad click id was on the landing page. */
  adClick: z.optional(z.enum(["google", "microsoft", "meta"])),
  /** Honeypot. Real people never fill it. */
  botcheck: text(200),
});

export type LeadInput = z.infer<typeof leadInputSchema>;
