import { ArrowRight, Info, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ApplyButton } from "@/components/apply/apply-button";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/inner/page-hero";
import { QuickAnswer, type KeyFact } from "@/components/sections/inner/quick-answer";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import {
  applyHref,
  type College,
  collegeHref,
  collegesDisclaimer,
  examsFor,
  hasCollegePage,
  routeLabels,
  type Stream,
  streams,
} from "@/data/colleges";
import type { Faq } from "@/data/faqs";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

/**
 * One page per college that has brochure figures: /colleges/<stream>/<slug>/.
 * Everything on the page comes from src/data/colleges.ts — nothing is added per college here,
 * so no claim is made that the data doesn't support (e.g. whether a college has a management
 * quota is explained by admission route, not asserted).
 */

type Params = { stream: string; college: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return streams.flatMap((s) =>
    s.colleges.filter(hasCollegePage).map((c) => ({ stream: s.key, college: c.slug })),
  );
}

function lookup({ stream: key, college: slug }: Params) {
  const stream = streams.find((s) => s.key === key);
  const college = stream?.colleges.find((c) => c.slug === slug);
  if (!stream || !college || !hasCollegePage(college)) return undefined;
  return { stream, college };
}

const list = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;

const shortName = (c: College) => c.short ?? c.name;
const place = (c: College) => (c.area ? `${c.area}, ${c.city}` : c.city);

function routeSentence(stream: Stream, c: College) {
  const exams = examsFor(stream, c);
  if (stream.key === "medical")
    return `Every seat needs a NEET-UG score and is filled through official counselling — All India (MCC) or Maharashtra state counselling, depending on the seat.`;
  switch (c.route) {
    case "cap":
      return `Seats are filled through the Maharashtra State CET Cell's CAP rounds${exams.length ? `, using ${list(exams)} scores` : ""}.`;
    case "own":
      return `${shortName(c)} runs its own admission process${exams.length ? `, using ${list(exams)}` : ""}.`;
    case "national":
      return `Admission is through national counselling${exams.length ? ` based on ${list(exams)}` : ""}.`;
    default:
      return exams.length
        ? `Admission is based on ${list(exams)}.`
        : "Ask us about the current admission process.";
  }
}

function quotaSentence(stream: Stream, c: College) {
  if (stream.key === "medical")
    return "Private medical colleges also have institutional and NRI quota seats, and these are filled through the same NEET counselling — there is no admission outside counselling.";
  if (c.government)
    return `${shortName(c)} is a government or government-aided institute, so there is no management quota — every seat is filled on merit through the official rounds.`;
  switch (c.route) {
    case "national":
      return "Seats here are filled only on merit through national counselling — there is no management quota.";
    case "own":
      return "The institute publishes its own rounds, fees and any institute-level seats each year — we help you apply on time and compare it with other options.";
    default:
      return `If it is a private unaided college, a share of seats may also be filled at institute level (management quota) under state rules; government and government-aided colleges don't have one. Ask us which applies to ${shortName(c)} this year.`;
  }
}

function figures(c: College) {
  return [
    c.fees && `fees ${c.fees}`,
    c.placement && `placement ${c.placement}`,
    c.cutoff && `cut-off ${c.cutoff}`,
  ].filter(Boolean) as string[];
}

function description(stream: Stream, c: College) {
  const full = `${c.name}, ${c.city}: ${figures(c).join(", ")} (2026). ${routeSentence(stream, c)} Free admission guidance.`;
  if (full.length <= 158) return full;
  const cut = full.slice(0, 155);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = lookup(await params);
  if (!found) return {};
  const { stream, college: c } = found;
  return pageMetadata({
    title: `${shortName(c)} Admission — Fees, Cut-off & Placement`,
    description: description(stream, c),
    path: collegeHref(stream.key, c.slug),
  });
}

export default async function CollegePage({ params }: { params: Promise<Params> }) {
  const found = lookup(await params);
  if (!found) notFound();
  const { stream, college: c } = found;
  const name = shortName(c);
  const exams = examsFor(stream, c);
  const path = collegeHref(stream.key, c.slug);

  const facts: KeyFact[] = [
    { label: "Location", value: place(c) },
    { label: "Courses", value: c.courses.join(" · ") },
    c.route && { label: "Admission route", value: routeLabels[c.route] },
    exams.length > 0 && { label: "Exams", value: exams.join(" · ") },
    c.fees && { label: "Fees", value: c.fees },
    c.placement && { label: "Placement", value: c.placement },
    c.cutoff && { label: "Cut-off", value: c.cutoff },
    c.workEx && { label: "Work experience", value: c.workEx },
    c.note && { label: "Note", value: c.note },
  ].filter(Boolean) as KeyFact[];

  const answer = `${c.name} is in ${place(c)} and offers ${c.courses.join(", ")}. ${routeSentence(stream, c)} Indicative figures for the 2026 admission year: ${figures(c).join(", ")}.`;

  const similar = (() => {
    const pool = stream.colleges.filter((x) => x.slug !== c.slug && hasCollegePage(x));
    const near = pool.filter((x) => x.region === c.region);
    return [...near, ...pool.filter((x) => x.region !== c.region)].slice(0, 6);
  })();

  const faqs: Faq[] = [
    c.fees && {
      q: `What are the fees at ${name}?`,
      a: `The indicative fees at ${c.name} are ${c.fees} for the 2026 admission year. Fees change every year and can differ by seat type, so confirm the current fee structure with the college.`,
    },
    c.cutoff && {
      q: `What is the cut-off for ${name}?`,
      a: `The cut-off in our 2026 brochure is ${c.cutoff}. Cut-offs change every year and every round, and differ by category and seat type — use it as a guide, not a promise.`,
    },
    exams.length > 0 && {
      q: `Which exams does ${name} accept?`,
      a: `${routeSentence(stream, c)} Check the college's current admission notice, as accepted exams can change.`,
    },
    {
      q: `Can Aspire EduTech help me get admission in ${name}?`,
      a: `Yes. We guide you through ${name}'s official admission process — exams, registrations, documents and every round — and suggest other realistic colleges alongside it. We don't sell seats: admission is always through the college's official process.`,
    },
  ].filter(Boolean) as Faq[];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollegeOrUniversity",
          name: c.name,
          ...(c.short && { alternateName: c.short }),
          url: absoluteUrl(path),
          address: {
            "@type": "PostalAddress",
            addressLocality: place(c),
            ...(c.region !== "India" && { addressRegion: "Maharashtra" }),
            addressCountry: "IN",
          },
        }}
      />
      <PageHero
        crumbs={[
          { name: "Colleges", path: "/colleges/" },
          { name: stream.title, path: stream.href },
          { name, path },
        ]}
        eyebrow={`${stream.title} · ${c.city}`}
        title={`${c.name}: admission, fees and cut-off`}
        intro={`Indicative fees, placement and cut-off for ${name}, how admission works, and how we can help you apply through the official process.`}
        primaryCta={{ label: "Apply for admission", href: applyHref(c.slug) }}
      >
        <p className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-ink">
          <MapPin className="size-4 shrink-0 text-brand-600" aria-hidden />
          {place(c)}
        </p>
      </PageHero>

      <QuickAnswer
        answer={answer}
        source="Figures from Aspire EduTech's brochure for the 2026 admission year — confirm with the college"
        facts={facts}
      />

      <section aria-labelledby="how-title" className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="how-title"
              eyebrow="Admission"
              title={`How do I get admission in ${name}?`}
            />
            <div className="prose-body mt-6">
              <p>{routeSentence(stream, c)}</p>
              <p>{quotaSentence(stream, c)}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ApplyButton
                college={c.slug}
                className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-brand-600 px-6 font-bold text-white transition-colors hover:bg-brand-700"
              >
                Enquire about {name}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </ApplyButton>
              <Link
                href={stream.programmeHref}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-line px-6 font-semibold text-ink hover:border-brand-500 hover:text-brand-600"
              >
                Full {stream.noun} admission process
              </Link>
            </div>
          </div>
          <div className="self-start rounded-3xl border border-line bg-paper p-7">
            <h3 className="font-sans text-lg font-bold">Useful guides</h3>
            <ul className="mt-4 space-y-3">
              {[
                c.route === "cap" && { href: "/cap-round-guide/", label: "CAP rounds explained" },
                stream.key !== "medical" &&
                  c.route !== "national" &&
                  !c.government && {
                    href: "/management-quota-admission/",
                    label: "How the management quota works",
                  },
                { href: "/admission-calendar/", label: "Admission calendar 2027" },
                { href: stream.href, label: `All ${stream.noun} colleges` },
              ]
                .filter((x): x is { href: string; label: string } => Boolean(x))
                .map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
                    >
                      {l.label} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section aria-labelledby="similar-title" className="section">
          <div className="container-page">
            <SectionHeading
              id="similar-title"
              eyebrow="Compare"
              title={`Similar ${stream.noun} colleges`}
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={collegeHref(stream.key, x.slug)}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-[box-shadow,border-color] hover:border-brand-500 hover:shadow-soft"
                  >
                    <span className="font-semibold text-ink group-hover:text-brand-600">
                      {x.name}
                    </span>
                    <span className="mt-1 text-sm text-ink-soft">{place(x)}</span>
                    <span className="mt-3 text-sm font-semibold text-ink">
                      {figures(x).join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex gap-2.5 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-brand-800">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              {collegesDisclaimer}
            </p>
          </div>
        </section>
      )}

      <FaqSection faqs={faqs} title={`${name}: FAQs`} className="bg-white" />
      <CtaBand
        title={`Planning to apply to ${name}?`}
        text="Share your score and preferences — we'll check your chances, suggest realistic alternatives and guide you through every step of the official process."
      />
    </>
  );
}
