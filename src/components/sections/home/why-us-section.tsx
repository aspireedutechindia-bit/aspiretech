import { ArrowRight, CalendarCheck, Check, Phone, X } from "lucide-react";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { bookingHref, site } from "@/data/site";

// From the January 2026 brochure ("Why you need us?").
const problems = [
  "Too many college choices",
  "Cut-offs that keep changing",
  "Lack of proper information and guidance",
  "Limited time — which brings pressure, panic and anxiety",
];

const solutions = [
  "Find the best college and the right course for you",
  "Expert guidance through every admission round",
  "Stay updated on the latest cut-offs and fees",
  "Merit and management quota (paid seats) admissions",
  "No fake promises — admissions done with accountability",
];

/** Homepage: the problems students face, and how Aspire helps. */
export function WhyUsSection() {
  return (
    <section aria-labelledby="why-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why you need us"
          title="Admissions are stressful. They don't have to be."
          intro={site.mission + " — with 20+ years of experience behind every recommendation."}
        />

        <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <RevealItem className="rounded-3xl border border-line bg-white p-7 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">What students face</h3>
            <ul className="mt-6 space-y-4">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600">
                    <X className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-plum-600 p-7 text-white shadow-lift sm:p-8">
            <div aria-hidden className="dot-grid absolute inset-0 opacity-20 invert" />
            <h3 className="relative font-display text-xl font-semibold text-white">
              How Aspire helps
            </h3>
            <ul className="relative mt-6 space-y-4">
              {solutions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-saffron-500 text-ink">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <Link
              href="/management-quota-admission/"
              className="group relative mt-7 inline-flex items-center gap-1.5 font-semibold text-saffron-300 hover:text-white"
            >
              How management quota admission works
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </RevealItem>
        </RevealGroup>

        <div className="mt-6 flex flex-col gap-5 rounded-3xl border border-saffron-100 bg-saffron-50 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron-500 text-ink">
              <CalendarCheck className="size-6" aria-hidden />
            </span>
            <div>
              <p className="font-display text-xl font-semibold text-ink">
                Free first advisory meet
              </p>
              <p className="mt-1 text-ink-soft">
                By prior appointment only — at our Wakad, Pune office or on a call.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0 lg:flex-nowrap">
            {site.phones.map((p) => (
              <Button key={p.tel} asChild variant="outline" size="lg">
                <a href={`tel:${p.tel}`}>
                  <Phone aria-hidden /> {p.display}
                </a>
              </Button>
            ))}
            <Button asChild size="lg">
              <Link href={bookingHref}>
                Book appointment <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
