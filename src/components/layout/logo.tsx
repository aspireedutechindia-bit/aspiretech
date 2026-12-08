import Link from "next/link";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = { variant?: "color" | "white"; className?: string; priority?: boolean };

/** Logo lockup (428 × 122 source). WebP with PNG fallback. */
export function Logo({ variant = "color", className, priority }: Props) {
  const file = variant === "white" ? "logo-white" : "logo";
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("inline-flex shrink-0 items-center rounded-md", className)}
    >
      <picture>
        <source type="image/webp" srcSet={`/assets/${file}.webp`} />
        <img
          src={`/assets/${file}.png`}
          alt={site.name}
          width={428}
          height={122}
          className="h-10 w-auto sm:h-11"
          fetchPriority={priority ? "high" : "auto"}
        />
      </picture>
    </Link>
  );
}
