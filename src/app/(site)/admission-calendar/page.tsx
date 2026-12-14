import { ArrowRight, CalendarClock, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { AlertsSignup } from "@/components/forms/alerts-signup";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/inner/page-hero";
import { formatDate, QuickAnswer } from "@/components/sections/inner/quick-answer";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import { calendar, calendarUpdated, statusLabels } from "@/data/calendar";
import type { Faq } from "@/data/faqs";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const path = "/admission-calendar/";
const title = "Admission Calendar 2027 — CET, JEE, NEET & CAP Dates";
const description =
  "2027 admission dates in one place: MHT-CET, MAH-MBA CET, JEE Main, NEET-UG, law and BBA CETs, CAT result and CAP rounds — announced and expected.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const faqs: Faq[] = [
  {
    q: "Are these dates final?",
    a: "No. The State CET Cell calls its 2027 schedule tentative, and NTA can also change dates. Dates marked “Expected” are not announced yet and follow the usual time of year. We update this page when new notices come out — always confirm on the official website before you plan around a date.",
  },
  {
    q: "Why are there two attempts for some CETs?",
    a: "For 2027 the State CET Cell has scheduled two attempts for several entrance tests, including MHT-CET (PCM and PCB), MAH-MBA/MMS CET, the 5-year LLB CET and the BBA/BCA CET. Check that year's rules on how the two attempts are counted before deciding whether to take both.",
  },
  {
    q: "When do CAP rounds start?",
    a: "CAP rounds start after the CET results — usually between June and August, depending on the course, and run until about September. Registration and document verification come first, so keep your certificates ready before the results.",
  },
  {
    q: "How do I get these dates on WhatsApp?",
    a: "Sign up for our free WhatsApp alerts on this page, choose your course, and save our number. We send exam dates, results and CAP round schedules when they are announced.",
  },
];

export default function AdmissionCalendarPage() {
  return (
    <>
      <JsonLd
        data={articleSchema({
          headline: title,
          description,
          path,
          dateModified: calendarUpdated,
          about: calendar.map((g) => `${g.title} admission dates`),
        })}
      />
      <PageHero
        crumbs={[{ name: "Admission calendar", path }]}
        eyebrow="Admission year 2027–28"
        title="Admission calendar 2027"
        intro="Every important date for engineering, MBA, medical, law and BBA admissions in Maharashtra — entrance exams, results and CAP rounds — on one page, kept up to date."
      />

      <QuickAnswer
        answer="For 2027 admissions, MAH-MBA/MMS CET is on 28–30 January and 1–3 April, JEE Main session 1 is in late January, MHT-CET (PCM) is on 16–26 April and 10–15 May, and NEET-UG is expected in May. CAP rounds usually run from June to September. The CET Cell's dates are tentative, so confirm each date on the official website."
        reviewed={calendarUpdated}
        facts={[
          { label: "MAH-MBA CET", value: "28–30 Jan · 1–3 Apr 2027" },
          { label: "JEE Main", value: "Late Jan · Apr 2027" },
          { label: "MHT-CET (PCM)", value: "16–26 Apr · 10–15 May 2027" },
          { label: "NEET-UG", value: "Expected May 2027" },
          { label: "LLB 5-year CET", value: "28–29 Mar · 24 May 2027" },
          { label: "CAP rounds", value: "Usually Jun – Sep" },
        ]}
      />

      <section aria-labelledby="dates-title" className="section bg-white">
        <div className="container-page">
          <SectionHeading
            id="dates-title"
            eyebrow="Dates by course"
            title="Exam, result and CAP dates by course"
            intro="“Announced (tentative)” means the exam body has published the dates. “Expected” means they are not announced yet and we show the usual time of year."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {calendar.map((g) => (
              <section
                key={g.key}
                aria-labelledby={`cal-${g.key}`}
                className="flex flex-col rounded-3xl border border-line bg-paper p-6 sm:p-7"
              >
                <h3 id={`cal-${g.key}`} className="font-sans text-xl font-bold text-ink">
                  {g.title}
                </h3>
                <ol className="mt-5 divide-y divide-line">
                  {g.events.map((e) => (
                    <li key={e.what} className="grid gap-1 py-3.5 sm:grid-cols-[1fr_auto] sm:gap-4">
                      <div>
                        <p className="font-semibold text-ink">{e.what}</p>
                        {e.note && <p className="mt-0.5 text-sm text-ink-soft">{e.note}</p>}
                      </div>
                      <div className="sm:text-right">
                        <p className="font-bold whitespace-nowrap text-brand-700 tabular-nums">
                          {e.when}
                        </p>
                        <span
                          className={cn(
                            "mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold",
                            e.status === "announced"
                              ? "bg-[#e7f6ee] text-[#157a45]"
                              : "bg-saffron-100 text-saffron-700",
                          )}
                        >
                          {statusLabels[e.status]}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-auto flex flex-col gap-2 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-1.5 text-ink-soft">
                    <ExternalLink className="size-3.5 shrink-0" aria-hidden />
                    Confirm on {g.official}
                  </p>
                  <Link
                    href={g.href}
                    className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
                  >
                    {g.linkLabel} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </section>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-ink-soft">
            <CalendarClock className="size-4 shrink-0" aria-hidden />
            Dates checked on {formatDate(calendarUpdated)}. Plan with the official notices — we
            update this page as new dates are announced.
          </p>
        </div>
      </section>

      <section aria-label="WhatsApp alerts" className="section">
        <div className="container-page max-w-4xl">
          <AlertsSignup />
        </div>
      </section>

      <FaqSection faqs={faqs} title="Admission calendar: FAQs" className="bg-white" />
      <CtaBand
        title="Plan your admission year with a counsellor"
        text="Tell us your course and scores — we'll map every exam, registration and CAP round for you, so nothing is missed."
      />
    </>
  );
}
