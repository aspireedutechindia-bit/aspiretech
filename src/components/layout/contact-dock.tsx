import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { bookingHref, primaryPhone, whatsappUrl } from "@/data/site";

/**
 * Conversion shortcuts:
 * - md+  : floating WhatsApp button, bottom-right
 * - <md  : sticky Call / WhatsApp / Book bar (replaces the floating button on phones)
 */
export function ContactDock() {
  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="group fixed right-6 bottom-6 z-40 hidden items-center gap-0 rounded-full bg-[#157a45] p-3.5 text-white shadow-lift transition-[gap,padding] duration-300 hover:gap-2 hover:pr-5 focus-visible:gap-2 focus-visible:pr-5 md:flex"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]/40 motion-reduce:hidden"
        />
        <WhatsAppIcon className="relative size-7" />
        <span className="relative max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
          Chat with us
        </span>
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(15_27_51/0.18)] md:hidden"
      >
        <ul className="grid grid-cols-3 text-xs font-semibold">
          <li>
            <a
              href={`tel:${primaryPhone.tel}`}
              className="flex flex-col items-center gap-1 py-2.5 text-ink"
            >
              <Phone className="size-5 text-brand-500" aria-hidden />
              Call
            </a>
          </li>
          <li>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 py-2.5 text-ink"
            >
              <WhatsAppIcon className="size-5 text-[#157a45]" />
              WhatsApp
            </a>
          </li>
          <li className="p-1.5">
            <Link
              href={bookingHref}
              className="flex h-full flex-col items-center justify-center gap-1 rounded-xl bg-saffron-500 text-ink"
            >
              <CalendarCheck className="size-5" aria-hidden />
              Book free session
            </Link>
          </li>
        </ul>
      </nav>
      {/* Spacer so the mobile bar never covers the footer */}
      <div aria-hidden className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" />
    </>
  );
}
