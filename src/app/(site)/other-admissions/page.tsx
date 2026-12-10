import type { Metadata } from "next";

import { ProgrammePage } from "@/components/sections/inner/programme-page";
import { getProgramme } from "@/data/admissions";
import { pageMetadata } from "@/lib/seo";

const programme = getProgramme("other-admissions");

export const metadata: Metadata = pageMetadata({
  title: programme.seo.title,
  description: programme.seo.description,
  path: programme.href,
});

export default function OtherAdmissionsPage() {
  return <ProgrammePage slug="other-admissions" />;
}
