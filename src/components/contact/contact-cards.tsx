import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { fullAddress, site, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

const card =
  "group flex gap-4 rounded-2xl border border-line bg-white p-5 transition-[box-shadow,border-color] hover:border-brand-200 hover:shadow-soft";
const iconWrap =
  "grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white";
const label = "text-xs font-bold tracking-[0.14em] text-ink-soft uppercase";

/** Address / phone / email (and optionally WhatsApp + hours) as click-to-act cards. */
export function ContactCards({ full = false, className }: { full?: boolean; className?: string }) {
  return (
    <ul className={cn("grid gap-4", className)}>
      <li>
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={card}>
          <span className={iconWrap}>
            <MapPin className="size-5" aria-hidden />
          </span>
          <span>
            <span className={label}>Visit our office</span>
            <span className="mt-1 block text-ink">{fullAddress}</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </span>
        </a>
      </li>
      <li className={card}>
        <span className={iconWrap}>
          <Phone className="size-5" aria-hidden />
        </span>
        <span>
          <span className={label}>Call us</span>
          {[...site.phones, ...(full ? site.helplines : [])].map((p) => (
            <a
              key={p.tel}
              href={`tel:${p.tel}`}
              className="mt-1 block font-semibold text-ink hover:text-brand-600"
            >
              {p.display}
            </a>
          ))}
        </span>
      </li>
      <li>
        <a href={`mailto:${site.email}`} className={card}>
          <span className={iconWrap}>
            <Mail className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className={label}>Email us</span>
            <span className="mt-1 block font-semibold break-all text-ink">{site.email}</span>
          </span>
        </a>
      </li>
      {full && (
        <>
          <li>
            <a
              href={`https://wa.me/${site.nriContact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={card}
            >
              <span className={iconWrap}>
                <Globe className="size-5" aria-hidden />
              </span>
              <span>
                <span className={label}>NRI & Gulf students</span>
                <span className="mt-1 block font-semibold text-ink">
                  {site.nriContact.name} · {site.nriContact.display}
                </span>
                <span className="block text-sm text-ink-soft">
                  {site.nriContact.role} (WhatsApp)
                </span>
                <span className="sr-only">(opens WhatsApp in a new tab)</span>
              </span>
            </a>
          </li>
          <li>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={card}>
              <span className={iconWrap}>
                <WhatsAppIcon className="size-5" />
              </span>
              <span>
                <span className={label}>WhatsApp</span>
                <span className="mt-1 block font-semibold text-ink">{site.whatsapp.display}</span>
                <span className="sr-only">(opens WhatsApp in a new tab)</span>
              </span>
            </a>
          </li>
          <li className={card}>
            <span className={iconWrap}>
              <Clock className="size-5" aria-hidden />
            </span>
            <span>
              <span className={label}>Office hours</span>
              {site.officeHours.map((h) => (
                <span key={h.days} className="mt-1 block text-ink">
                  <span className="font-semibold">{h.days}:</span> {h.hours}
                </span>
              ))}
            </span>
          </li>
        </>
      )}
    </ul>
  );
}
