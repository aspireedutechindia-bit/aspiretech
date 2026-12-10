import type { Metadata } from "next";
import { cookies } from "next/headers";

import { THEME_COOKIE } from "@/lib/admin-theme";
import { cn } from "@/lib/utils";

/** The admin area: private, never indexed, without the public site's header and footer. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin | Aspire EduTech" },
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const dark = (await cookies()).get(THEME_COOKIE)?.value === "dark";
  return (
    <div
      id="admin-root"
      className={cn(
        "admin-theme flex min-h-dvh flex-1 flex-col bg-[var(--admin-canvas)] text-ink",
        dark && "dark",
      )}
    >
      {children}
    </div>
  );
}
