import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-xl border border-input bg-white px-4 text-base text-ink shadow-xs transition-[border-color,box-shadow] outline-none placeholder:text-ink-soft/80 focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/10 md:text-[0.9375rem]",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
