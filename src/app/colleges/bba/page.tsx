import type { Metadata } from "next";

import { CollegeListPage } from "@/components/colleges/college-list-page";
import { getStream } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

const stream = getStream("bba");

export const metadata: Metadata = pageMetadata({ ...stream.seo, path: stream.href });

export default function BbaCollegesPage() {
  return (
    <CollegeListPage
      streamKey="bba"
      image={{ name: "gre-mentoring", alt: "A mentor reviewing progress with a student" }}
    />
  );
}
