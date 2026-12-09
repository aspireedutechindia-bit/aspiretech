import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/shared/json-ld";
import { Picture } from "@/components/shared/picture";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { bookingHref, whatsappUrl } from "@/data/site";
import type { ImageRef } from "@/lib/images";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro: string;
  image?: ImageRef;
  /** Main button; defaults to "Book Free Counselling". */
  primaryCta?: { label: string; href: string };
  /** Extra content under the CTAs (e.g. fact chips). */
  children?: React.ReactNode;
};

/** Inner-page hero: visible breadcrumb + BreadcrumbList JSON-LD, H1, CTAs, optional photo. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  primaryCta = { label: "Book Free Counselling", href: bookingHref },
  children,
}: Props) {
  return (
    <section aria-labelledby="page-title" className="mesh-bg relative overflow-hidden">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div
        aria-hidden
        className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />
      <div className="container-page relative grid items-center gap-12 pt-8 pb-16 md:pt-12 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
              <li>
                <Link href="/" className="hover:text-brand-600">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5 text-ink-soft/60" aria-hidden />
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-ink">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="hover:text-brand-600">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
          <h1 id="page-title" className={eyebrow ? "mt-4 text-h1" : "mt-8 text-h1"}>
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-ink-soft">{intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="text-[#157a45]" /> Talk to a mentor
              </a>
            </Button>
          </div>
          {children}
        </div>

        {image && (
          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden
              className="absolute -inset-4 -z-0 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 via-plum-100/60 to-saffron-100/70"
            />
            <div className="relative overflow-hidden rounded-[2rem] border-[5px] border-white shadow-lift">
              <Picture
                name={image.name}
                alt={image.alt}
                priority="desktop"
                sizes="(min-width: 1024px) 560px, 100vw"
                imgClassName="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
