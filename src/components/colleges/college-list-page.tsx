import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

import { CollegeDirectory } from "@/components/colleges/college-directory";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import {
  applyHref,
  collegesDisclaimer,
  getStream,
  regionLabels,
  routeLabels,
  streams,
  type Region,
  type StreamKey,
} from "@/data/colleges";
import { streamFaqs } from "@/data/college-faqs";
import type { ImageRef } from "@/lib/images";
import { absoluteUrl } from "@/lib/seo";

const routeHelp = [
  {
    label: routeLabels.cap,
    text: "Seats filled by the State CET Cell through CAP rounds — one registration and option form covers many colleges.",
  },
  {
    label: routeLabels.own,
    text: "The institute or university runs its own application, often with its own entrance test or accepted exam scores.",
  },
  {
    label: routeLabels.national,
    text: "Admission through a national exam and its counselling (for example JoSAA, MCC, CAT or CLAT).",
  },
  {
    label: "Management quota",
    text: "Private colleges fill a share of their seats at institute level (paid seats), as government rules allow. We guide you through it legally and transparently.",
  },
];

const regionOrder: Region[] = ["Pune", "Mumbai", "Maharashtra", "India"];

/** Shared layout for every /colleges/<stream>/ page. */
export function CollegeListPage({ streamKey, image }: { streamKey: StreamKey; image: ImageRef }) {
  const stream = getStream(streamKey);
  const others = streams.filter((s) => s.key !== streamKey);
  const regionCounts = regionOrder
    .map((r) => ({ r, n: stream.colleges.filter((c) => c.region === r).length }))
    .filter((x) => x.n > 0);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Top ${stream.title}`,
          url: absoluteUrl(stream.href),
          numberOfItems: stream.colleges.length,
          itemListElement: stream.colleges.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CollegeOrUniversity",
              name: c.name,
              address: {
                "@type": "PostalAddress",
                addressLocality: c.area ? `${c.area}, ${c.city}` : c.city,
                ...(c.region !== "India" && { addressRegion: "Maharashtra" }),
                addressCountry: "IN",
              },
            },
          })),
        }}
      />
      <PageHero
        crumbs={[
          { name: "Colleges", path: "/colleges/" },
          { name: stream.title, path: stream.href },
        ]}
        eyebrow="Pune · Mumbai · India"
        title={`Top ${stream.title}`}
        intro={stream.intro}
        image={image}
        primaryCta={{ label: "Apply now", href: `${applyHref()}?stream=${stream.key}` }}
      >
        <ul aria-label="Colleges listed" className="mt-8 flex flex-wrap gap-2">
          {[
            "Updated for 2026 admissions",
            `${stream.colleges.length} colleges`,
            ...regionCounts.map(({ r, n }) => `${regionLabels[r]} · ${n}`),
          ].map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink"
            >
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="list-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="list-title"
            eyebrow="College list"
            title={`Find your ${stream.noun} college`}
            intro="Search the list and tap Apply now — we'll help you get admission through merit rounds or the management quota, and handle every step."
          />
          <div className="mt-10">
            <CollegeDirectory
              streamKey={stream.key}
              noun={stream.noun}
              feesLabel={stream.feesLabel}
              capExams={stream.capExams}
              colleges={stream.colleges}
            />
          </div>
          <p className="mt-8 flex gap-2.5 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-brand-800">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {collegesDisclaimer}
          </p>
        </div>
      </section>

      <section aria-labelledby="routes-title" className="section bg-white">
        <div className="container-page">
          <SectionHeading
            id="routes-title"
            eyebrow="How admission works"
            title="How colleges fill their seats"
            intro="Each college card shows its admission route. Many students apply through more than one — we plan them together so no deadline is missed."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {routeHelp.map((r) => (
              <li key={r.label} className="rounded-3xl border border-line bg-paper p-6">
                <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
                  {r.label}
                </span>
                <p className="mt-4 leading-relaxed text-ink-soft">{r.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href="/management-quota-admission/"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
            >
              Management quota guide <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href={stream.programmeHref}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
            >
              Read the full admission process <ArrowRight className="size-4" aria-hidden />
            </Link>
            {others.map((o) => (
              <Link
                key={o.key}
                href={o.href}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
              >
                Top {o.title} <ArrowRight className="size-4" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={streamFaqs(stream)}
        title={`${stream.title}: FAQs`}
        intro={`Quick answers about ${stream.noun} admission in Pune, Mumbai and across India.`}
      />

      <CtaBand
        title="Not sure which college fits you?"
        text="Share your score and preferences — our counsellors will build a realistic college list with you and guide you through merit and management quota admission."
      />
    </>
  );
}
