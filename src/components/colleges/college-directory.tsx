"use client";

import { ArrowRight, MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useId, useState } from "react";

import {
  applyHref,
  type City,
  examsFor,
  getStream,
  routeLabels,
  type StreamKey,
} from "@/data/colleges";
import { cn } from "@/lib/utils";

const cityFilters = ["All", "Pune", "Mumbai"] as const;
type CityFilter = (typeof cityFilters)[number];

/** Lowercase, without accents and punctuation, for forgiving search. */
const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9 ]/g, " ");

/**
 * Searchable list of a stream's colleges. Every card is in the server-rendered HTML, so the
 * list works (and is indexed) without JavaScript; search and the city filter only hide cards.
 */
export function CollegeDirectory({ streamKey }: { streamKey: StreamKey }) {
  const stream = getStream(streamKey);
  const uid = useId();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<CityFilter>("All");
  const q = normalise(useDeferredValue(query)).trim();

  const matches = (name: string, area: string | undefined, c: City) =>
    (city === "All" || c === city) &&
    (q === "" || q.split(/\s+/).every((w) => normalise(`${name} ${area ?? ""} ${c}`).includes(w)));

  const visible = stream.colleges.filter((c) => matches(c.name, c.area, c.city));

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:p-5">
        <div className="relative flex-1">
          <label htmlFor={`${uid}-q`} className="sr-only">
            Search {stream.noun} colleges
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-ink-soft"
            aria-hidden
          />
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by college name or area"
            className="h-12 w-full rounded-xl border border-input bg-paper pr-4 pl-11 text-base text-ink outline-none placeholder:text-ink-soft/80 focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 md:text-[0.9375rem]"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by city"
          className="flex gap-1 rounded-xl bg-paper p-1"
        >
          {cityFilters.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className="h-10 flex-1 rounded-lg px-4 text-sm font-semibold text-ink-soft transition-colors hover:text-ink aria-pressed:bg-white aria-pressed:text-brand-600 aria-pressed:shadow-soft sm:flex-none"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-sm font-semibold text-ink-soft">
        {visible.length === stream.colleges.length
          ? `${visible.length} colleges`
          : `Showing ${visible.length} of ${stream.colleges.length} colleges`}
      </p>

      <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stream.colleges.map((c) => {
          const exams = examsFor(stream, c);
          return (
            <li
              key={c.slug}
              className={cn(
                "flex flex-col rounded-3xl border border-line bg-white p-6 shadow-soft",
                !matches(c.name, c.area, c.city) && "hidden",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-sans text-[1.0625rem] leading-snug font-bold text-ink">
                  {c.name}
                </h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold",
                    c.city === "Pune"
                      ? "bg-saffron-100 text-saffron-700"
                      : "bg-brand-50 text-brand-700",
                  )}
                >
                  {c.city}
                </span>
              </div>
              {c.area && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
                  <MapPin className="size-3.5 shrink-0" aria-hidden />
                  {c.area}
                </p>
              )}

              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                    Courses
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{c.courses.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                    Admission
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
                      {routeLabels[c.route]}
                    </span>
                    {exams.map((e) => (
                      <span
                        key={e}
                        className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-ink"
                      >
                        {e}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              {c.note && (
                <p className="mt-4 rounded-xl bg-paper px-3 py-2 text-xs font-semibold text-ink">
                  {c.note}
                </p>
              )}

              <Link
                href={applyHref(c.slug)}
                className="group mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-bold text-brand-600 hover:text-brand-700"
              >
                Apply now
                <span className="sr-only"> for admission guidance: {c.name}</span>
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && (
        <div className="mt-2 rounded-3xl border border-dashed border-line bg-white p-8 text-center">
          <p className="font-semibold text-ink">No colleges match “{query}”.</p>
          <p className="mt-1 text-sm text-ink-soft">
            Not listed here? We guide admissions to many more colleges —{" "}
            <Link href={applyHref()} className="font-semibold text-brand-600 underline">
              apply and tell us your choice
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
