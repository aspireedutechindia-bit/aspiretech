import type { Metadata } from "next";

import { CollegeListPage } from "@/components/colleges/college-list-page";
import { getStream } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

const stream = getStream("medical");

export const metadata: Metadata = pageMetadata({ ...stream.seo, path: stream.href });

export default function MedicalCollegesPage() {
  return (
    <CollegeListPage
      streamKey="medical"
      image={{ name: "gre-student", alt: "A student working through papers at a table" }}
    />
  );
}
