import type { Metadata } from "next";

import { AlertsSignup } from "@/components/forms/alerts-signup";
import { GuidePage } from "@/components/sections/inner/guide-page";
import { mbaAfterResultsGuide as guide } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...guide.seo, path: guide.href });

export default function MbaAfterResultsPage() {
  return (
    <GuidePage
      guide={guide}
      cta={{
        title: "Got your result? Get a free college list",
        text: "Share your scores, academics and budget — in a free 15-minute call we'll build a realistic list of MBA colleges across CAP rounds, other exams and institute-level seats.",
      }}
    >
      <section aria-label="WhatsApp alerts" className="section">
        <div className="container-page max-w-4xl">
          <AlertsSignup course="MBA / MMS (CAT / MAH-CET)" />
        </div>
      </section>
    </GuidePage>
  );
}
