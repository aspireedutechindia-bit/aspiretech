import type { Metadata } from "next";

import { NriSection } from "@/components/sections/home/nri-section";
import { GuidePage } from "@/components/sections/inner/guide-page";
import { nriGuide as guide } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...guide.seo, path: guide.href });

export default function NriAdmissionPage() {
  return (
    <GuidePage
      guide={guide}
      cta={{
        title: "Build a bright future with the right guidance",
        text: "Message us on WhatsApp from the UAE or anywhere in the Gulf — we'll plan your route to a top engineering college in India.",
      }}
    >
      <NriSection className="bg-transparent" showGuideLink={false} />
    </GuidePage>
  );
}
