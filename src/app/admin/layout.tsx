import type { Metadata } from "next";

/** The admin area: private, never indexed, without the public site's header and footer. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin | Aspire EduTech" },
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-dvh flex-1 flex-col bg-[#f5f3ef] text-ink">{children}</div>;
}
