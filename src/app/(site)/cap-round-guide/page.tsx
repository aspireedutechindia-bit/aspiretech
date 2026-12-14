import type { Metadata } from "next";

import { AlertsSignup } from "@/components/forms/alerts-signup";
import { GuidePage } from "@/components/sections/inner/guide-page";
import { capGuide as guide } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...guide.seo, path: guide.href });

export default function CapRoundGuidePage() {
  return (
    <GuidePage
      guide={guide}
      cta={{
        title: "Get your option form reviewed",
        text: "Share your score, category and preferences — we'll prepare your CAP option form with you from previous rounds' cut-offs and guide you after every allotment.",
      }}
    >
      <section aria-label="WhatsApp alerts" className="section">
        <div className="container-page max-w-4xl">
          <AlertsSignup />
        </div>
      </section>
    </GuidePage>
  );
}
