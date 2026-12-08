import { Counter } from "@/components/motion/counter";
import { stats } from "@/data/site";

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
    </section>
  );
}
