import { ArrowRight, Award, CalendarCheck, CircleCheck, Plane, Trophy } from "lucide-react";
import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { Picture } from "@/components/shared/picture";
import { Button, buttonVariants } from "@/components/ui/button";
import { bookingHref, site, stats, trustPoints } from "@/data/site";

/*
 * Illustration geometry (viewBox 560 × 560): routes from cities across Maharashtra
 * converge on Pune and Mumbai. Positions are illustrative — roughly in the right
 * direction from Pune — and keep clear of the photo arch and the floating badges.
 */
const PUNE = { x: 125, y: 300 };
const MUMBAI = { x: 70, y: 250 };
const routes = [
  { name: "Nagpur", x: 440, y: 115, d: "M440 115 Q260 -60 70 250" },
  { name: "Solapur", x: 482, y: 340, d: "M482 340 Q310 -90 125 300" },
  { name: "Latur", x: 470, y: 215, d: "M470 215 Q300 -40 125 300" },
  { name: "Amravati", x: 330, y: 70, d: "M330 70 Q200 40 125 300" },
  { name: "Chh. Sambhajinagar", x: 190, y: 110, d: "M190 110 Q150 180 125 300" },
  { name: "Nashik", x: 105, y: 175, d: "M105 175 Q70 200 70 250" },
  { name: "Kolhapur", x: 95, y: 372, d: "M95 372 Q90 330 125 300" },
];
const pct = (n: number) => `${(n / 560) * 100}%`;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mesh-bg relative overflow-hidden">
      <div
        aria-hidden
        className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="container-page relative grid items-center gap-12 pt-10 pb-28 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-12 lg:pb-36">
        {/* Copy */}
        <div className="max-w-2xl">
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-brand-100 bg-white/85 py-1.5 pr-4 pl-1.5 text-sm font-medium text-ink-soft shadow-soft">
            <span className="shrink-0 rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-white">
              {site.experienceYears}+ yrs
            </span>
            {/* Non-breaking spaces keep "Medical · International" together when it wraps. */}
            {"MBA · Engineering · Medical · International"}
          </p>

          <h1 id="hero-title" className="mt-6 text-display">
            {/* A plain-language line inside the H1 tells search engines and AI assistants
                what the business is; the tagline below stays the visual headline. */}
            <span className="mb-3 block font-sans text-base font-bold tracking-normal text-brand-600 sm:text-lg">
              College admission consultants in Pune
            </span>
            Empowering{" "}
            <span className="relative inline-block">
              Dreams,
              <svg
                aria-hidden
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-saffron-500"
              >
                <path
                  d="M3 17C60 7 160 3 297 11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-plum-500 bg-clip-text text-transparent">
              Guiding Futures
            </span>
          </h1>

          {/* Not animated: this paragraph can be the page's largest text block (the LCP
              element), and fading it in would delay that metric. */}
          <p className="mt-7 max-w-xl text-lead text-ink-soft">
            We help students from across Maharashtra and abroad get admission to top engineering,
            medical, MBA and law colleges in Pune, Mumbai and across India — through merit or the
            management quota — and to universities abroad. Aspire guides you at every step.
          </p>

          <div
            className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "200ms" }}
          >
            <Button asChild size="lg">
              <Link href={bookingHref}>
                Book Free Counselling
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <ApplyButton className={buttonVariants({ size: "lg", variant: "outline" })}>
              Apply for Admission
            </ApplyButton>
          </div>

          <ul
            aria-label="Our promise"
            className="mt-6 flex animate-rise flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink"
            style={{ animationDelay: "240ms" }}
          >
            {trustPoints.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CircleCheck className="size-4 text-emerald-600" aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          <ul
            className="mt-9 grid max-w-lg animate-rise grid-cols-3 gap-3 text-sm"
            style={{ animationDelay: "280ms" }}
          >
            {[
              { icon: Award, big: `${site.experienceYears}+`, small: "Years of experience" },
              { icon: Trophy, big: `${stats[0].value}${stats[0].suffix}`, small: stats[0].label },
              { icon: CalendarCheck, big: "Free", small: "First advisory meet" },
            ].map((b) => (
              <li key={b.small} className="border-l-2 border-saffron-400 pl-3">
                <span className="block font-display text-2xl font-semibold text-ink">{b.big}</span>
                <span className="block leading-snug text-ink-soft">{b.small}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual: routes across Maharashtra into Pune & Mumbai + counsellors photo */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <svg
            aria-hidden
            viewBox="0 0 560 560"
            className="absolute inset-0 size-full overflow-visible"
          >
            <defs>
              <radialGradient id="map-fill" cx="38%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dae6f7" />
              </radialGradient>
              <pattern id="map-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.3" fill="#b6cdef" />
              </pattern>
              <linearGradient id="route-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="#e8822a" />
                <stop offset="100%" stopColor="#93307a" />
              </linearGradient>
            </defs>
            <circle cx="280" cy="270" r="235" fill="url(#map-fill)" />
            <circle cx="280" cy="270" r="235" fill="url(#map-dots)" />
            <circle cx="280" cy="270" r="235" fill="none" stroke="#87abe1" strokeOpacity=".5" />

            {/* Mumbai ↔ Pune */}
            <path
              d={`M${MUMBAI.x} ${MUMBAI.y} Q95 290 ${PUNE.x} ${PUNE.y}`}
              fill="none"
              stroke="#0f1b33"
              strokeOpacity=".35"
              strokeWidth="2"
              strokeDasharray="3 5"
            />

            {/* Routes from each city */}
            {routes.map((r, i) => (
              <g key={r.name} fill="none" strokeLinecap="round">
                <path
                  d={r.d}
                  stroke="#2a64ae"
                  strokeOpacity=".25"
                  strokeWidth="1.5"
                  strokeDasharray="3 6"
                />
                <path
                  d={r.d}
                  pathLength={1}
                  stroke="url(#route-grad)"
                  strokeWidth="2"
                  strokeDasharray="1"
                  className="animate-route"
                  style={{ ["--route-length" as string]: 1, animationDelay: `${400 + i * 120}ms` }}
                />
                <circle cx={r.x} cy={r.y} r="5" fill="#2a64ae" stroke="#fff" strokeWidth="2" />
              </g>
            ))}

            {/* A small dot travelling along the longest route */}
            <circle
              r="4.5"
              fill="#e8822a"
              className="motion-reduce:hidden"
              style={{
                offsetPath: `path("${routes[0]!.d}")`,
                // Starts after the page has settled and stops after a few loops:
                // SVG motion repaints on the main thread, so it shouldn't run forever.
                animation: "hero-fly 6s 3s cubic-bezier(.45,.05,.4,1) 4 both",
              }}
            />
          </svg>

          {/* City labels (HTML for crisp text) */}
          {routes.map((r) => (
            <span
              key={r.name}
              aria-hidden
              className="absolute -translate-x-1/2 -translate-y-[170%] rounded-full bg-white/90 px-2 py-0.5 text-[0.6875rem] font-semibold whitespace-nowrap text-ink shadow-soft ring-1 ring-line sm:text-xs"
              style={{ left: pct(r.x), top: pct(r.y) }}
            >
              {r.name}
            </span>
          ))}

          {/* Hubs. Pune (our office) pulses — an HTML element so the animation stays on the compositor. */}
          <span
            aria-hidden
            className="absolute size-[2.6%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink"
            style={{ left: pct(MUMBAI.x), top: pct(MUMBAI.y) }}
          />
          <span
            aria-hidden
            className="absolute size-[3.2%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pct(PUNE.x), top: pct(PUNE.y) }}
          >
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-saffron-500" />
            <span className="absolute inset-[11%] rounded-full border-[2.5px] border-white bg-saffron-500" />
          </span>
          {[
            // Mumbai's label sits above its dot and Pune's to the left, so neither collides on phones.
            { name: "Mumbai", at: MUMBAI, place: "-translate-x-1/2 -translate-y-[170%]" },
            { name: "Pune", at: PUNE, place: "-translate-x-[calc(100%+0.6rem)] -translate-y-1/2" },
          ].map((h) => (
            <span
              key={h.name}
              aria-hidden
              className={`absolute ${h.place} rounded-full bg-ink px-2.5 py-0.5 text-[0.6875rem] font-semibold text-white sm:text-xs`}
              style={{ left: pct(h.at.x), top: pct(h.at.y) }}
            >
              {h.name}
            </span>
          ))}

          {/* Counsellors photo in an arch */}
          <div className="absolute top-[22%] right-[23%] bottom-0 left-[27%] overflow-hidden rounded-t-full rounded-b-[2rem] border-[5px] border-white bg-brand-50 shadow-lift">
            <Picture
              name="hero-counsellors"
              alt="Two Aspire EduTech counsellors reviewing a student's documents"
              sizes="(min-width: 1024px) 280px, 50vw"
              priority="desktop"
              className="block size-full"
              imgClassName="size-full object-cover object-[50%_30%]"
            />
          </div>

          {/* Floating badges */}
          <Link
            href="/study-abroad/"
            className="absolute -top-6 left-0 flex animate-float items-center gap-2.5 rounded-2xl border border-white bg-white/95 py-2 pr-3.5 pl-2 shadow-lift transition-shadow hover:shadow-xl sm:top-0 sm:gap-3 sm:py-2.5 sm:pr-4 sm:pl-2.5"
            style={{ animationDelay: "-1.75s" }}
          >
            <span className="grid size-8 place-items-center rounded-xl bg-plum-500 text-white sm:size-10">
              <Plane className="size-4 sm:size-5" aria-hidden />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold text-ink">International</span>
              <span className="hidden text-xs text-ink-soft sm:block">
                USA · UK · Canada · Australia
              </span>
            </span>
          </Link>
          <div className="absolute bottom-[2%] left-0 animate-float rounded-2xl border border-white bg-white/95 p-3 shadow-lift sm:bottom-[14%] sm:p-4">
            <p className="font-display text-3xl leading-none font-semibold text-brand-600 sm:text-4xl">
              {stats[2].value}
              {stats[2].suffix}
            </p>
            <p className="mt-1 text-xs font-medium text-ink-soft sm:text-sm">
              success
              <br />
              rate
            </p>
          </div>
          <div
            className="absolute right-0 bottom-[3%] flex animate-float items-center gap-3 rounded-2xl border border-white bg-white/95 py-2.5 pr-4 pl-2.5 shadow-lift"
            style={{ animationDelay: "-3.5s" }}
          >
            <span className="grid size-10 place-items-center rounded-xl bg-saffron-500 text-ink">
              <CalendarCheck className="size-5" aria-hidden />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold text-ink">Free first session</span>
              <span className="block text-xs text-ink-soft">No fees · No pressure</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
