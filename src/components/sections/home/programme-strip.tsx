import { ArrowUpRight, GraduationCap, Plane } from "lucide-react";
import Link from "next/link";

import { programmes } from "@/data/admissions";

/** Admission programmes at a glance, overlapping the bottom of the hero. */
export function ProgrammeStrip() {
  return (
    <section aria-labelledby="programmes-strip-title" className="relative z-10 -mt-16 lg:-mt-20">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
            <h2
              id="programmes-strip-title"
              className="flex items-center gap-2 font-sans text-xs font-bold tracking-[0.18em] text-ink-soft uppercase"
            >
              <GraduationCap className="size-4 text-saffron-500" aria-hidden />
              Admission guidance by programme
            </h2>
            <Link
              href="/colleges/"
              className="text-sm font-semibold text-brand-600 hover:underline"
            >
              Browse colleges
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-line lg:grid-cols-5">
            {[
              ...programmes.map((p) => ({
                key: p.slug,
                href: p.href,
                icon: p.icon,
                label: p.label,
                sub: p.exams.slice(0, 3).join(" · "),
              })),
              {
                key: "international",
                href: "/study-abroad/",
                icon: Plane,
                label: "International",
                sub: "USA · UK · Canada · Australia · Europe",
              },
            ].map((p) => (
              <li key={p.key} className="bg-white last:col-span-2 lg:last:col-span-1">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-brand-50/60 sm:p-6"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                      <p.icon className="size-5" aria-hidden />
                    </span>
                    <ArrowUpRight
                      className="size-4 text-ink-soft opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold text-ink">
                      {p.label}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{p.sub}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
