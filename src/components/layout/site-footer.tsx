import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { CurrentYear } from "@/components/layout/current-year";
import { Logo } from "@/components/layout/logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/brand-icons";
import { abroadMenu, admissionMenu, footerGuideMenu, guideMenu } from "@/data/nav";
import { fullAddress, mainNav, site, testPrepLinks, whatsappUrl } from "@/data/site";

const heading = "text-xs font-bold tracking-[0.18em] text-saffron-300 uppercase";
const link = "text-white/70 transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.15] invert" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/3 size-[36rem] rounded-full bg-brand-500/20 blur-3xl"
      />

      <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="white" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {site.name} helps students from across Maharashtra secure admission to top colleges in
            Pune and Mumbai — MBA, engineering, medical and more — with study abroad and test prep
            guidance too.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aspire EduTech on Instagram (opens in a new tab)"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Aspire EduTech on WhatsApp (opens in a new tab)"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Quick links">
          <p className={heading}>Quick links</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[...mainNav, { label: "Apply for admission", href: "/apply/" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <p className={heading}>Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {admissionMenu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={link}>
                  {m.label} admission
                </Link>
              </li>
            ))}
            {abroadMenu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={link}>
                  {m.label}
                </Link>
              </li>
            ))}
            {testPrepLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
            {[...guideMenu, ...footerGuideMenu].map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={link}>
                  {m.label === "Management quota" ? "Management quota guide" : m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Get in touch</p>
          <address className="mt-5 space-y-4 text-sm not-italic">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex gap-3 ${link}`}
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden />
              <span>{fullAddress}</span>
            </a>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className={`flex items-center gap-3 ${link}`}>
                <Phone className="size-4 shrink-0 text-saffron-400" aria-hidden />
                {p.display}
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              className={`flex items-center gap-3 break-all ${link}`}
            >
              <Mail className="size-4 shrink-0 text-saffron-400" aria-hidden />
              {site.email}
            </a>
            <p className="flex gap-3 text-white/70">
              <Clock className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden />
              <span>
                {site.officeHours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.hours}
                  </span>
                ))}
              </span>
            </p>
          </address>
          <p className="mt-5 text-xs leading-relaxed text-white/60">
            Offices: {site.officeCities.join(" · ")}
          </p>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear buildYear={new Date().getFullYear()} /> {site.name}. All rights reserved.
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
