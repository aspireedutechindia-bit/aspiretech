import { Mail, Phone } from "lucide-react";

import { InstagramIcon } from "@/components/shared/brand-icons";
import { site } from "@/data/site";

/** Slim contact strip above the header — desktop/tablet only. */
export function TopBar() {
  return (
    <div className="hidden bg-ink text-[0.8125rem] text-white/80 md:block">
      <div className="container-page flex h-10 items-center justify-between gap-6">
        <ul className="flex items-center gap-5">
          {site.phones.map((p) => (
            <li key={p.tel}>
              <a
                href={`tel:${p.tel}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="size-3.5 text-saffron-400" aria-hidden />
                {p.display}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="size-3.5 text-saffron-400" aria-hidden />
              {site.email}
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-5">
          <p className="hidden lg:block">
            <span className="font-semibold text-white">Free</span> first counselling session
          </p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <InstagramIcon className="size-4" />
            <span>{site.instagram.handle}</span>
            <span className="sr-only">(opens Instagram in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
