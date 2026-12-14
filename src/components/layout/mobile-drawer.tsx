"use client";

import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  abroadMenu,
  admissionMenu,
  admissionOverviewHref,
  footerGuideMenu,
  guideMenu,
} from "@/data/nav";
import { bookingHref, mainNav, site, testPrepLinks, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

type Props = {
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Where focus returns when the drawer closes (the menu button). */
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
};

/**
 * Slide-in drawer menu for screens below 1024px. Loaded on demand by <MobileNav>,
 * so its dialog code (focus trap, scroll lock) isn't part of the initial page JS.
 */
export default function MobileDrawer({ pathname, open, onOpenChange, returnFocusTo }: Props) {
  const item = (href: string, label: string, sub = false) => (
    <SheetClose asChild key={href}>
      <Link
        href={href}
        aria-current={isActive(pathname, href) ? "page" : undefined}
        className={cn(
          "flex items-center justify-between rounded-xl px-3 font-medium text-ink transition-colors hover:bg-brand-50 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-600",
          sub ? "py-2 text-[0.9375rem] text-ink-soft" : "py-3 text-lg",
        )}
      >
        {label}
      </Link>
    </SheetClose>
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        id="mobile-menu"
        side="right"
        className="w-[88vw] max-w-sm gap-0 overflow-y-auto border-line bg-paper p-0"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          returnFocusTo.current?.focus();
        }}
      >
        {/* Clicking the logo navigates home and closes the drawer. */}
        <SheetClose asChild>
          <div className="flex h-18 shrink-0 items-center border-b border-line px-5">
            <Logo />
          </div>
        </SheetClose>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation and contact options</SheetDescription>

        <nav aria-label="Mobile" className="shrink-0 px-3 py-4">
          <ul className="space-y-0.5">
            {mainNav.slice(0, 2).map((l) => (
              <li key={l.href}>{item(l.href, l.label)}</li>
            ))}
            {[
              { heading: "Admissions · Pune & Mumbai", items: admissionMenu, overview: true },
              { heading: "Study abroad & test prep", items: abroadMenu, overview: false },
              { heading: "Guides", items: [...guideMenu, ...footerGuideMenu], overview: false },
            ].map((group) => (
              <li key={group.heading} className="pt-2">
                <p className="px-3 pb-1 text-xs font-bold tracking-[0.16em] text-ink-soft uppercase">
                  {group.heading}
                </p>
                <ul className="space-y-0.5">
                  {group.overview && (
                    <li>{item(admissionOverviewHref, "How admission guidance works", true)}</li>
                  )}
                  {group.items.map((m) => (
                    <li key={m.href}>
                      {item(m.href, m.label)}
                      {m.href === "/test-prep/" && (
                        <ul className="ml-4 border-l border-line pl-2">
                          {testPrepLinks.map((l) => (
                            <li key={l.href}>{item(l.href, l.label, true)}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            {mainNav.slice(2).map((l) => (
              <li key={l.href} className="first:pt-2">
                {item(l.href, l.label)}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto shrink-0 space-y-3 border-t border-line bg-white px-5 py-6">
          <SheetClose asChild>
            <Button asChild size="lg" className="w-full">
              <Link href={bookingHref}>
                Book Free Counselling <ArrowRight />
              </Link>
            </Button>
          </SheetClose>
          <Button asChild variant="whatsapp" size="lg" className="w-full">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </Button>
          <div className="space-y-2 pt-2 text-sm text-ink-soft">
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 py-1">
                <Phone className="size-4 text-brand-500" aria-hidden /> {p.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 py-1 break-all">
              <Mail className="size-4 shrink-0 text-brand-500" aria-hidden /> {site.email}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
