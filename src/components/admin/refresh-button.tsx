"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { cn } from "@/lib/utils";

/** Reloads the page's data from the database without a full page reload. */
export function RefreshButton({ className }: { className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      onClick={() => startTransition(() => router.refresh())}
      disabled={pending}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 text-sm font-semibold hover:border-brand-500 hover:text-brand-600 disabled:opacity-70",
        className,
      )}
    >
      <RefreshCw className={cn("size-4", pending && "animate-spin")} aria-hidden />
      {pending ? "Refreshing…" : "Refresh"}
    </button>
  );
}
