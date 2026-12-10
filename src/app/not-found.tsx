import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  // A missing page has no canonical address (the root layout's "/" must not apply here).
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="mesh-bg relative overflow-hidden">
        <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
        <div className="container-page relative flex flex-col items-center py-24 text-center md:py-32">
          <span className="grid size-16 place-items-center rounded-2xl bg-white text-saffron-600 shadow-lift">
            <Compass className="size-8" aria-hidden />
          </span>
          <p className="mt-8 font-display text-7xl font-semibold text-brand-200 md:text-8xl">404</p>
          <h1 className="mt-4 text-h1">Looks like this route is off the map</h1>
          <p className="mt-5 max-w-xl text-lead text-ink-soft">
            The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back
            on course.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                Back to home <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact/">Contact us</Link>
            </Button>
          </div>
          <ul className="mt-12 flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-brand-500 hover:text-brand-600"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
