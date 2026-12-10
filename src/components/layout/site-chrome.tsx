import { ApplyDialogHost } from "@/components/apply/apply-dialog-host";
import { ContactDock } from "@/components/layout/contact-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TopBar } from "@/components/layout/top-bar";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { Analytics } from "@/components/shared/analytics";
import { JsonLd } from "@/components/shared/json-ld";
import { VisitTracker } from "@/components/shared/visit-tracker";
import { organizationSchema, websiteSchema } from "@/lib/schema";

/** Header, footer and site-wide extras for every public page (not the admin area). */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Who we are, on every page: helps search engines and AI assistants identify the business. */}
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lift transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <TopBar />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      <ContactDock />
      <RevealObserver />
      <ApplyDialogHost />
      <Analytics />
      <VisitTracker />
    </>
  );
}
