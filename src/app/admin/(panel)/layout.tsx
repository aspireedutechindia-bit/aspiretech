import { ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";

import { logoutAction } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/layout/logo";
import { requireAdmin } from "@/lib/server/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const email = await requireAdmin();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Logo className="[&_img]:h-8! sm:[&_img]:h-9!" />
          <span className="hidden rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 sm:inline">
            Admin
          </span>
          <AdminNav className="ml-2 hidden md:flex" />
          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-soft hover:bg-ink/5 hover:text-ink lg:inline-flex"
            >
              View site <ExternalLink className="size-3.5" aria-hidden />
            </Link>
            <span
              className="hidden max-w-48 truncate px-2 text-sm text-ink-soft xl:inline"
              title={email}
            >
              {email}
            </span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-soft hover:bg-ink/5 hover:text-ink"
              >
                <LogOut className="size-4" aria-hidden /> Log out
              </button>
            </form>
          </div>
        </div>
        <AdminNav className="flex border-t border-line px-3 py-2 md:hidden" />
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </>
  );
}
