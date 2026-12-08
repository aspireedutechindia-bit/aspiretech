import type { Metadata } from "next";

import { site } from "@/data/site";

type PageMeta = {
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/about-us/". */
  path: string;
};

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
};

/** Unique title, description, canonical URL, Open Graph and Twitter card for a page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
