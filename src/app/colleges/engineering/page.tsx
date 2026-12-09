import type { Metadata } from "next";

import { CollegeListPage } from "@/components/colleges/college-list-page";
import { getStream } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

const stream = getStream("engineering");

export const metadata: Metadata = pageMetadata({ ...stream.seo, path: stream.href });

export default function EngineeringCollegesPage() {
  return (
    <CollegeListPage
      streamKey="engineering"
      image={{ name: "test-prep-study", alt: "A student preparing for an entrance exam" }}
    />
  );
}
