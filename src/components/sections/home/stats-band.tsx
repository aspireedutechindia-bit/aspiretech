import { Counter } from "@/components/motion/counter";
import { MapPin } from "lucide-react";

import { site, stats } from "@/data/site";

export function StatsBand() {
  return (
    <section
      aria-label="Aspire in numbers"
      className="relative overflow-hidden bg-ink py-16 md:py-20"
    >
      <div aria-hidden className="dot-grid absolute inset-0 opacity-20 invert" />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-20 size-96 rounded-full bg-plum-500/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -top-32 right-0 size-96 rounded-full bg-brand-500/30 blur-3xl"
      />
      <dl className="container-page relative grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col border-l border-white/15 pl-5 md:pl-7">
            <dt className="order-2 mt-2 text-sm font-medium text-white/70 md:text-base">
              {s.label}
            </dt>
            <dd className="font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="container-page relative mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm text-white/75 md:flex-row md:items-center md:gap-6">
        <p className="flex shrink-0 items-center gap-2 font-semibold text-white">
          <MapPin className="size-4 text-saffron-300" aria-hidden />
          Headquarters: Wakad, Pune
        </p>
        <p>
          <span className="sr-only">Offices in: </span>
          {site.officeCities.join(" · ")}
        </p>
      </div>
    </section>
  );
}
