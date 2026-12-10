"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { type AdminTheme, THEME_COOKIE } from "@/lib/admin-theme";
import { cn } from "@/lib/utils";

const EVENT = "aspire:admin-theme";

/** Switches the admin between light and dark, straight away and remembered for a year. */
export function ThemeToggle({ initial, className }: { initial: AdminTheme; className?: string }) {
  const [theme, setTheme] = useState(initial);
  const next: AdminTheme = theme === "dark" ? "light" : "dark";

  // Keep every toggle on the page (sidebar and phone header) showing the same state.
  useEffect(() => {
    const sync = (e: Event) => setTheme((e as CustomEvent<AdminTheme>).detail);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        document.getElementById("admin-root")?.classList.toggle("dark", next === "dark");
        document.cookie = `${THEME_COOKIE}=${next}; path=/admin; max-age=31536000; samesite=lax`;
        window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink-soft hover:bg-ink/5 hover:text-ink",
        className,
      )}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {theme === "dark" ? (
        <Sun className="size-4" aria-hidden />
      ) : (
        <Moon className="size-4" aria-hidden />
      )}
      <span className="sr-only sm:not-sr-only">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
