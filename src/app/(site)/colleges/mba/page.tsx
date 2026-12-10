import type { Metadata } from "next";

import { CollegeListPage } from "@/components/colleges/college-list-page";
import { getStream } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

const stream = getStream("mba");

export const metadata: Metadata = pageMetadata({ ...stream.seo, path: stream.href });

export default function MbaCollegesPage() {
  return (
    <CollegeListPage
      streamKey="mba"
      image={{ name: "gmat-mentoring", alt: "A mentor guiding an MBA aspirant" }}
    />
  );
}
