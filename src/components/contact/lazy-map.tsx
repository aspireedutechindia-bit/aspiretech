"use client";

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { fullAddress, site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Google Map that only loads when it scrolls near the viewport (or on click),
 * keeping ~500 kB of third-party JavaScript off the initial page load.
 */
export function LazyMap({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || load) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  return (
    <div
      ref={ref}
      className={cn(
        "dot-grid relative overflow-hidden rounded-3xl border border-line bg-brand-50",
        className,
      )}
    >
      {load ? (
        <iframe
          src={site.mapEmbedUrl}
          title={`Map: ${site.name}, ${site.address.line2}, ${site.address.city}`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoad(true)}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full bg-white text-saffron-600 shadow-lift">
            <MapPin className="size-6" aria-hidden />
          </span>
          <span className="font-semibold text-ink">Load map</span>
          <span className="max-w-xs text-sm text-ink-soft">{fullAddress}</span>
        </button>
      )}
    </div>
  );
}
