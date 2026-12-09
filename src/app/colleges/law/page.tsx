import type { Metadata } from "next";

import { CollegeListPage } from "@/components/colleges/college-list-page";
import { getStream } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

const stream = getStream("law");

export const metadata: Metadata = pageMetadata({ ...stream.seo, path: stream.href });

export default function LawCollegesPage() {
  return (
    <CollegeListPage
      streamKey="law"
      image={{ name: "team-discussion", alt: "Students discussing college options around a table" }}
    />
  );
}
