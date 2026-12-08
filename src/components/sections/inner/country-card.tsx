import { Check } from "lucide-react";

import { Flag } from "@/components/shared/flag";
import { Picture } from "@/components/shared/picture";
import type { Country } from "@/data/countries";

/** Destination card. `id` = country code so /study-abroad/#usa deep-links work. */
export function CountryCard({ country: c }: { country: Country }) {
  return (
    <article
      id={c.code}
      className="gradient-border group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        {c.image ? (
          <Picture
            name={c.image.name}
            alt={c.image.alt}
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            className="block size-full"
            imgClassName="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <EuropeArt />
        )}
        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-ink shadow-soft backdrop-blur">
          <Flag code={c.code} /> {c.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-h3">{c.tagline}</h3>
        <p className="mt-2 leading-relaxed text-ink-soft">{c.intro}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {c.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-ink">
              <Check className="mt-0.5 size-4 shrink-0 text-saffron-600" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <p className="border-t border-line pt-5 text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">
            Exams you may need
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            {c.exams.map((e) => (
              <div key={e.exam} className="flex justify-between gap-4">
                <dt className="font-semibold whitespace-nowrap text-ink">{e.exam}</dt>
                <dd className="text-right text-ink-soft">{e.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

/** Illustrated header for destinations without a photo. */
function EuropeArt() {
  return (
    <div className="relative size-full bg-gradient-to-br from-[#0b2a7a] via-brand-700 to-plum-600">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-20 invert" />
      <svg aria-hidden viewBox="0 0 160 90" className="absolute inset-0 size-full">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={80 + Math.cos(a) * 26}
              cy={45 + Math.sin(a) * 26}
              r="2.4"
              fill="#ffcc00"
            />
          );
        })}
        <path
          d="M20 80 Q80 10 140 70"
          fill="none"
          stroke="#fff"
          strokeOpacity=".35"
          strokeDasharray="2 4"
        />
      </svg>
    </div>
  );
}
