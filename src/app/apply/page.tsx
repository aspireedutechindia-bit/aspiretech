import { ArrowRight, CalendarCheck, ListChecks, PhoneCall, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ApplyForm } from "@/components/apply/apply-form";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { streams } from "@/data/colleges";
import { primaryPhone, whatsappUrl } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apply for Admission Guidance — MBA, Law & Engineering Colleges",
  description:
    "Apply for free admission guidance from Aspire EduTech for MBA, law, engineering and other colleges in Pune and Mumbai. Tell us your course, preferred college and score — a counsellor will call you.",
  path: "/apply/",
});

const next = [
  {
    icon: PhoneCall,
    title: "We call you",
    text: "A counsellor calls to understand your scores, category, preferences and budget.",
  },
  {
    icon: ListChecks,
    title: "Your college plan",
    text: "A realistic list of colleges, the exams and forms each one needs, and every deadline.",
  },
  {
    icon: CalendarCheck,
    title: "Guidance until admission",
    text: "Registrations, documents, CAP option forms and each college's own process — step by step.",
  },
];

export default function ApplyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Apply", path: "/apply/" }])} />
      <section aria-labelledby="page-title" className="mesh-bg relative overflow-hidden">
        <div
          aria-hidden
          className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />
        <div className="container-page relative pt-8 pb-12 md:pt-12 md:pb-16">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-brand-600">
                  Home
                </Link>
              </li>
              <li aria-hidden>›</li>
              <li aria-current="page" className="font-semibold text-ink">
                Apply
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">Apply now</p>
          <h1 id="page-title" className="mt-4 max-w-3xl text-h1">
            Apply for admission guidance
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-ink-soft">
            Tell us the course and college you&apos;re aiming for in Pune or Mumbai. A counsellor
            will call you and guide you through every step of the admission process — the first
            session is free.
          </p>
        </div>
      </section>

      <section aria-label="Application form" className="pb-20 md:pb-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <ApplyForm />

          <div className="space-y-6 lg:pt-2">
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <h2 className="font-sans text-lg font-bold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {next.map((n) => (
                  <li key={n.title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                      <n.icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{n.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                        {n.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl bg-ink p-7 text-white">
              <p className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="size-5 text-saffron-300" aria-hidden />
                Honest, independent advice
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                We&apos;re an independent counselling service — not an agent of any college — and we
                never promise admission. Seats are allotted on merit through each college&apos;s
                official process.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild variant="whatsapp">
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp us
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <a href={`tel:${primaryPhone.tel}`}>Call {primaryPhone.display}</a>
                </Button>
              </div>
            </div>

            <nav aria-label="College lists" className="rounded-3xl border border-line bg-white p-7">
              <h2 className="font-sans text-lg font-bold">Browse colleges first</h2>
              <ul className="mt-4 space-y-2">
                {streams.map((s) => (
                  <li key={s.key}>
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
                    >
                      {s.title} in Pune &amp; Mumbai <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
