import { ArrowRight, Check, Plane } from "lucide-react";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Flag } from "@/components/shared/flag";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";

const help = [
  "Country, course and university shortlisting",
  "Applications, SOP, LOR and essays",
  "Scholarship guidance",
  "Visa and pre-departure support",
  "SAT, GRE and GMAT coaching",
];

/** Homepage: international (study abroad) admissions, on a dark band. */
export function InternationalSection() {
  return (
    <section
      aria-labelledby="international-title"
      className="section relative overflow-hidden bg-ink text-white"
    >
      <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.12] invert" />
      <div
        aria-hidden
        className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-plum-500/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-brand-500/25 blur-3xl"
      />

      <div className="container-page relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="international-title"
            eyebrow="International admissions"
            title="Study at top universities abroad"
            intro="Planning to study overseas? We guide you to universities in the USA, UK, Canada, Australia and Europe — from choosing the right course to landing with your visa in hand."
            invert
          />
          <ul className="mt-8 space-y-3">
            {help.map((h) => (
              <li key={h} className="flex items-start gap-3 text-white/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-saffron-500 text-ink">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/apply/?stream=abroad">
                Apply now <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/study-abroad/">Explore study abroad</Link>
            </Button>
          </div>
        </div>

        <RevealGroup as="ul" className="grid content-start gap-4 sm:grid-cols-2">
          {countries.map((c, i) => (
            <RevealItem
              as="li"
              key={c.code}
              className={i === countries.length - 1 && countries.length % 2 ? "sm:col-span-2" : ""}
            >
              <Link
                href="/study-abroad/"
                className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors hover:border-white/25 hover:bg-white/10"
              >
                <Flag code={c.code} className="h-7 w-[2.625rem] rounded-md ring-white/20" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold">{c.name}</span>
                  <span className="block text-sm text-white/65">{c.tagline}</span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden
                />
              </Link>
            </RevealItem>
          ))}
          <li className="flex items-center gap-3 px-1 pt-2 text-sm text-white/60 sm:col-span-2">
            <Plane className="size-4 text-saffron-300" aria-hidden />
            Engineering, MBA, law, medicine and more — undergraduate and postgraduate.
          </li>
        </RevealGroup>
      </div>
    </section>
  );
}
