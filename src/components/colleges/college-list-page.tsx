import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

import { CollegeDirectory } from "@/components/colleges/college-directory";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import {
  applyHref,
  collegesDisclaimer,
  getStream,
  routeLabels,
  streams,
  type StreamKey,
} from "@/data/colleges";
import type { ImageRef } from "@/lib/images";
import { absoluteUrl } from "@/lib/seo";

const routeHelp = {
  cap: "Seats filled by the State CET Cell through CAP rounds — one registration and option form covers many colleges.",
  own: "The institute or university runs its own application, often with its own entrance test or accepted exam scores.",
  national:
    "Admission through a national exam and its counselling (for example CAT, CLAT or JoSAA).",
};

/** Shared layout for /colleges/mba/, /colleges/law/ and /colleges/engineering/. */
export function CollegeListPage({ streamKey, image }: { streamKey: StreamKey; image: ImageRef }) {
  const stream = getStream(streamKey);
  const others = streams.filter((s) => s.key !== streamKey);
  const count = (city: string) => stream.colleges.filter((c) => c.city === city).length;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${stream.title} in Pune and Mumbai`,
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
                addressRegion: "Maharashtra",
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
        eyebrow="Pune & Mumbai"
        title={`${stream.title} in Pune & Mumbai`}
        intro={stream.intro}
        image={image}
        primaryCta={{ label: "Apply now", href: `${applyHref()}?stream=${stream.key}` }}
      >
        <ul aria-label="Colleges listed" className="mt-8 flex flex-wrap gap-2">
          {[
            `${stream.colleges.length} colleges`,
            `Pune · ${count("Pune")}`,
            `Mumbai · ${count("Mumbai")}`,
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
            intro="Search the list, then apply — we'll help you check eligibility, plan the entrance exams and handle every step of admission."
          />
          <div className="mt-10">
            <CollegeDirectory streamKey={stream.key} />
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
            title="Three ways colleges fill their seats"
            intro="Each college card shows its admission route. Many students apply through more than one — we plan them together so no deadline is missed."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {(Object.keys(routeLabels) as (keyof typeof routeLabels)[]).map((r) => (
              <li key={r} className="rounded-3xl border border-line bg-paper p-6">
                <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
                  {routeLabels[r]}
                </span>
                <p className="mt-4 leading-relaxed text-ink-soft">{routeHelp[r]}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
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
                {o.title} in Pune &amp; Mumbai <ArrowRight className="size-4" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which college fits you?"
        text="Share your score and preferences — our counsellors will build a realistic college list with you and guide you through every admission round."
      />
    </>
  );
}
