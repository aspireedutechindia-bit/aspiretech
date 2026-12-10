import { ExternalLink, LogOut } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";

import { logoutAction } from "@/app/admin/actions";
import { RefreshButton } from "@/components/admin/refresh-button";
import { SidebarNav } from "@/components/admin/sidebar-nav";
import { ThemeToggle } from "@/components/admin/theme-toggle";
import { THEME_COOKIE } from "@/lib/admin-theme";
import { requireAdmin } from "@/lib/server/auth";
import { navCounts } from "@/lib/server/leads";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdmin();
  const theme = (await cookies()).get(THEME_COOKIE)?.value === "dark" ? "dark" : "light";
  const counts = await navCounts(viewer).catch((error: unknown) => {
    console.error("Sidebar counts failed:", error);
    return null;
  });
  const initials = viewer.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const brand = (
    <Link href="/admin/" className="flex items-center gap-2.5 rounded-md" aria-label="Dashboard">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo.webp"
        alt="Aspire EduTech"
        width={428}
        height={122}
        className="h-8 w-auto dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo-white.webp"
        alt="Aspire EduTech"
        width={428}
        height={122}
        className="hidden h-8 w-auto dark:block"
      />
      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[0.7rem] font-semibold tracking-wide text-brand-700 uppercase">
        Admin
      </span>
    </Link>
  );

  return (
    <div className="flex min-h-dvh flex-1">
      {/* Sidebar (laptops and up) */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <div className="flex h-16 items-center px-5">{brand}</div>
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <Suspense>
            <SidebarNav role={viewer.role} counts={counts} layout="column" />
          </Suspense>
        </div>
        <div className="space-y-1 border-t border-line p-3">
          <Link
            href="/admin/account/"
            className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-ink/5"
            title="Your account"
          >
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-full bg-plum-500 text-sm font-semibold text-white"
            >
              {initials || "?"}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{viewer.name}</span>
              <span className="block truncate text-xs text-ink-soft">
                {viewer.owner ? "Owner" : viewer.role === "admin" ? "Admin" : "Counsellor"} ·{" "}
                {viewer.email}
              </span>
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-1">
            <ThemeToggle initial={theme} />
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-soft hover:bg-ink/5 hover:text-ink"
            >
              Site <ExternalLink className="size-3.5" aria-hidden />
            </Link>
            <form action={logoutAction} className="ml-auto">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft hover:bg-ink/5 hover:text-ink"
              >
                <LogOut className="size-4" aria-hidden /> Log out
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
          <div className="flex h-14 items-center gap-2 px-4 sm:px-6">
            <div className="lg:hidden">{brand}</div>
            <div className="ml-auto flex items-center gap-1">
              <RefreshButton />
              <ThemeToggle initial={theme} className="lg:hidden" />
              <Link
                href="/admin/account/"
                className="grid size-9 place-items-center rounded-full bg-plum-500 text-sm font-semibold text-white lg:hidden"
                aria-label={`Your account (${viewer.name})`}
              >
                {initials || "?"}
              </Link>
              <form action={logoutAction} className="lg:hidden">
                <button
                  type="submit"
                  className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-ink/5 hover:text-ink"
                  aria-label="Log out"
                >
                  <LogOut className="size-4" aria-hidden />
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-line px-3 py-2 lg:hidden">
            <Suspense>
              <SidebarNav role={viewer.role} counts={counts} layout="row" />
            </Suspense>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-[90rem] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
