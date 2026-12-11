import { ArrowRight, GraduationCap, Handshake, Phone, Trophy, Users } from "lucide-react";
import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { findCollege, getStream } from "@/data/colleges";
import { site } from "@/data/site";

// From the "Study in India" flyer for students and parents in the UAE and Gulf countries.
const nriColleges = [
  "nit-trichy",
  "nit-surathkal",
  "nit-warangal",
  "bits-pilani",
  "vit-vellore",
  "srm-chennai",
  "coep",
  "vjti",
].map((slug) => findCollege(slug)!.college);

const features = [
  { icon: GraduationCap, title: "Expert admission guidance" },
  { icon: Users, title: "NRI, OCI, PIO & CIWG students" },
  { icon: Handshake, title: "Personalised counselling" },
  { icon: Trophy, title: "Best career opportunities" },
];

const nriMessage =
  "Hi Aspire EduTech! I'm an NRI / OCI / PIO / Gulf student (or parent) interested in admission in India. Please guide me.";

/** Homepage: "Study in India" for NRI students in the UAE and Gulf countries. */
export function NriSection({
  className = "bg-white",
  showGuideLink = true,
}: {
  className?: string;
  showGuideLink?: boolean;
}) {
  const c = site.nriContact;
  return (
    <section aria-labelledby="nri-title" className={`section ${className}`}>
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="nri-title"
            eyebrow="For NRI, OCI, PIO & CIWG families in the UAE & Gulf"
            title="Your dream of studying in India starts here"
            intro="Living in the UAE or another Gulf country? We help NRI, OCI, PIO and CIWG students get engineering admission in top Indian colleges — and handle the process from abroad, step by step."
          />
          {showGuideLink && (
            <Link
              href="/nri-admission/"
              className="group mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
            >
              Read our NRI admission guide — DASA, CIWG & NRI / OCI / PIO quota
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          )}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li
                key={f.title}
                className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-4 font-semibold text-ink"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <f.icon className="size-5" aria-hidden />
                </span>
                {f.title}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl bg-ink p-6 text-white sm:p-7">
            <p className="font-display text-xl">Build a bright future with the right guidance.</p>
            <p className="mt-2 text-white/75">
              Talk to <strong className="font-semibold text-white">{c.name}</strong>, {c.role}.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(nriMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" /> WhatsApp {c.display}
                </a>
              </Button>
              <Button asChild variant="outline-inverse" size="lg">
                <a href={`tel:${c.tel}`}>
                  <Phone aria-hidden /> Call
                  <span className="sr-only"> {c.name}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-line bg-gradient-to-br from-brand-50 via-white to-saffron-50 p-6 sm:p-8">
          <p className="inline-flex rounded-2xl bg-saffron-500 px-4 py-1.5 text-sm font-bold text-ink sm:rounded-full">
            Engineering admissions in top Indian colleges
          </p>
          <RevealGroup
            as="ul"
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
          >
            {nriColleges.map((col) => (
              <RevealItem as="li" key={col.slug} className="min-w-0">
                <ApplyButton
                  college={col.slug}
                  stream="engineering"
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-soft transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="font-display text-base leading-tight font-semibold text-ink sm:text-lg">
                    {col.short ?? col.name}
                  </span>
                  <span className="mt-1 text-sm text-ink-soft">{col.city}</span>
                  <span className="mt-auto pt-3 text-sm font-bold text-brand-600 group-hover:text-brand-700">
                    Apply<span className="sr-only"> for admission: {col.name}</span> →
                  </span>
                </ApplyButton>
              </RevealItem>
            ))}
            <RevealItem
              as="li"
              className="col-span-2 min-w-0 sm:col-span-1 lg:col-span-2 xl:col-span-1"
            >
              <Link
                href="/colleges/engineering/"
                className="group flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-brand-200 p-4 text-brand-700 transition-colors hover:border-brand-500 hover:bg-white"
              >
                <span className="font-display text-base leading-tight font-semibold sm:text-lg">
                  + {getStream("engineering").colleges.length - nriColleges.length} more colleges
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold">
                  See the full list
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </RevealItem>
          </RevealGroup>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink">
            {["Top colleges", "Best guidance", "Stronger career"].map((t) => (
              <span key={t}>✓ {t}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
