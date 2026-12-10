import { SiteChrome } from "@/components/layout/site-chrome";

/** Public website: every page except the admin area. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
