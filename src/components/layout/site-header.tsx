"use client";

import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ApplyButton } from "@/components/apply/apply-button";
import { buttonVariants } from "@/components/ui/button";
import {
  abroadMenu,
  admissionMenu,
  admissionOverviewHref,
  footerGuideMenu,
  guideMenu,
  type MenuItem,
} from "@/data/nav";
import { bookingHref, mainNav, primaryPhone, testPrepLinks } from "@/data/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

const linkClass =
  "relative inline-flex h-10 items-center rounded-full px-2.5 text-sm font-medium whitespace-nowrap xl:px-3.5 xl:text-[0.9375rem] text-ink/80 transition-colors hover:text-ink aria-[current=page]:text-brand-600 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2.5 xl:aria-[current=page]:after:inset-x-3.5 aria-[current=page]:after:bottom-1 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-saffron-500";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const servicesActive = [
    admissionOverviewHref,
    ...admissionMenu.map((m) => m.href),
    ...abroadMenu.map((m) => m.href),
    ...guideMenu.map((m) => m.href),
    ...footerGuideMenu.map((m) => m.href),
    ...testPrepLinks.map((l) => l.href),
  ].some((href) => isActive(pathname, href));

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-40 border-b border-transparent transition-[background-color,box-shadow,border-color] duration-300 data-[scrolled=true]:border-line/70 data-[scrolled=true]:bg-white/80 data-[scrolled=true]:shadow-soft data-[scrolled=true]:backdrop-blur-xl data-[scrolled=true]:backdrop-saturate-150"
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Logo priority />

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-0.5">
            {mainNav.slice(0, 2).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <ServicesMenu active={servicesActive} />
            {mainNav.slice(2).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={linkClass}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${primaryPhone.tel}`}
            className="hidden items-center gap-2.5 rounded-full py-1 pr-2 pl-1 text-ink transition-colors hover:text-brand-600 xl:inline-flex"
          >
            <span className="grid size-10 place-items-center rounded-full border-2 border-saffron-500 text-saffron-600">
              <Phone className="size-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-ink-soft">Call anytime</span>
              <span className="block text-sm font-bold tabular-nums">{primaryPhone.display}</span>
            </span>
          </a>
          <a
            href={`tel:${primaryPhone.tel}`}
            aria-label={`Call ${primaryPhone.display}`}
            className="hidden size-10 place-items-center rounded-full border-2 border-saffron-500 text-saffron-600 sm:grid xl:hidden"
          >
            <Phone className="size-4" aria-hidden />
          </a>
          <ApplyButton
            className={cn(buttonVariants(), "h-10 px-4 text-sm sm:h-11 sm:px-6 sm:text-[0.95rem]")}
          >
            Enquire Now
            <ArrowRight className="hidden transition-transform group-hover/button:translate-x-0.5 min-[400px]:block" />
          </ApplyButton>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

/**
 * "Services" disclosure menu: opens on hover (mouse) or click/Enter, closes on Escape,
 * outside click, focus leaving, or choosing a link. The panel stays in the DOM (hidden
 * with `visibility`) so its links remain crawlable.
 */
function ServicesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const openedByHover = useRef(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!itemRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <li
      ref={itemRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(closeTimer.current);
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = window.setTimeout(() => setOpen(false), 160);
      }}
      onBlur={(e) => {
        if (!itemRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // A click right after hover-opening shouldn't immediately close the menu.
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((o) => !o);
        }}
        className={cn(
          "inline-flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-medium whitespace-nowrap text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink aria-expanded:bg-ink/5 aria-expanded:text-ink xl:px-3.5 xl:text-[0.9375rem]",
          active && "text-brand-600",
        )}
      >
        Services
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      <div
        id={panelId}
        data-open={open}
        className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-[opacity,translate,visibility] duration-200 data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <ServicesPanel />
      </div>
    </li>
  );
}

const groupHeading = "px-3 text-[0.6875rem] font-bold tracking-[0.16em] text-ink-soft uppercase";

function MenuLink({ item, children }: { item: MenuItem; children?: React.ReactNode }) {
  return (
    <li>
      <Link
        href={item.href}
        className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-brand-50/70 focus-visible:bg-brand-50/70"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover/item:bg-brand-500 group-hover/item:text-white">
          <item.icon className="size-[1.125rem]" aria-hidden />
        </span>
        <span className="block">
          <span className="block font-semibold text-ink">{item.label}</span>
          <span className="block text-[0.8125rem] leading-snug text-ink-soft">
            {item.description}
          </span>
        </span>
      </Link>
      {children}
    </li>
  );
}

function ServicesPanel() {
  return (
    <div className="grid max-h-[calc(100dvh-6.5rem)] w-[min(48rem,calc(100vw-3rem))] grid-cols-[1.15fr_1fr] overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-lift ring-1 ring-line">
      <div className="p-3">
        <p className={groupHeading + " pt-2 pb-1.5"}>Admissions · Pune &amp; Mumbai</p>
        <ul className="space-y-0.5">
          {admissionMenu.map((item) => (
            <MenuLink key={item.href} item={item} />
          ))}
        </ul>
        <Link
          href={admissionOverviewHref}
          className="mx-2.5 mt-2 mb-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          How admission guidance works <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <div className="flex flex-col border-l border-line bg-paper/60">
        <div className="p-3">
          <p className={groupHeading + " pt-2 pb-1.5"}>Study abroad &amp; test prep</p>
          <ul className="space-y-0.5">
            {abroadMenu.map((item) => (
              <MenuLink key={item.href} item={item}>
                {item.href === "/test-prep/" && (
                  <ul className="mt-0.5 mb-1 ml-[3.6rem] flex flex-wrap gap-1.5">
                    {testPrepLinks.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-600 focus-visible:border-brand-500"
                        >
                          {l.label.replace(" Preparation", "")}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </MenuLink>
            ))}
          </ul>
          <p className={groupHeading + " pt-3 pb-1.5"}>Guides</p>
          <ul className="space-y-0.5">
            {guideMenu.map((item) => (
              <MenuLink key={item.href} item={item} />
            ))}
          </ul>
        </div>
        <div className="relative mt-auto overflow-hidden bg-ink p-5 text-white">
          <div
            aria-hidden
            className="absolute -top-16 -right-16 size-40 rounded-full bg-brand-500/40 blur-3xl"
          />
          <p className="relative font-display text-lg leading-tight">Not sure where to start?</p>
          <p className="relative mt-1 text-sm text-white/70">
            Your first counselling session is free.
          </p>
          <Link
            href={bookingHref}
            className="relative mt-3 inline-flex items-center gap-2 text-sm font-semibold text-saffron-300 hover:text-saffron-100"
          >
            Book a session <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
