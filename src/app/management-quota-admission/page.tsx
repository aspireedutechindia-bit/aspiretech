import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { GuidePage } from "@/components/sections/inner/guide-page";
import { SectionHeading } from "@/components/shared/section-heading";
import { managementQuotaGuide as guide } from "@/data/guides";
import { streams } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...guide.seo, path: guide.href });

export default function ManagementQuotaPage() {
  return (
    <GuidePage
      guide={guide}
      cta={{
        title: "Talk to us about management quota",
        text: "Share your score, course and budget — we'll show you realistic merit and management quota options, with transparent fees and a 100% legal process.",
      }}
    >
      <section aria-labelledby="mq-colleges" className="section">
        <div className="container-page">
          <SectionHeading
            id="mq-colleges"
            eyebrow="Compare colleges"
            title="Fees, placements and cut-offs by course"
            intro="Our college lists show indicative fees, placements and cut-offs, so you can compare merit and management quota options before you apply."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {streams.map((s) => (
              <li key={s.key}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-[box-shadow,border-color] hover:border-brand-500 hover:shadow-soft"
                >
                  <s.icon className="size-6 text-brand-600" aria-hidden />
                  <span className="mt-4 font-display text-lg font-semibold text-ink">
                    {s.title}
                  </span>
                  <span className="mt-1 text-sm text-ink-soft">{s.colleges.length} colleges</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-brand-600">
                    View list
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </GuidePage>
  );
}
