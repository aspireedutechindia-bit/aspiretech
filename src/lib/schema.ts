import { site } from "@/data/site";
import type { Faq } from "@/data/faqs";
import { absoluteUrl } from "@/lib/seo";

/** EducationalOrganization + LocalBusiness — rendered on the homepage. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": orgId,
    name: site.name,
    alternateName: site.shortName,
    slogan: site.tagline,
    description: site.description,
    url: `${site.url}/`,
    logo: absoluteUrl("/assets/logo.png"),
    image: absoluteUrl("/og-image.png"),
    email: site.email,
    telephone: site.phones[0].tel,
    contactPoint: [
      ...[...site.phones, ...site.helplines].map((p) => ({
        "@type": "ContactPoint",
        telephone: p.tel,
        contactType: "admissions",
        areaServed: "IN",
      })),
      {
        "@type": "ContactPoint",
        telephone: site.nriContact.tel,
        contactType: "NRI admissions",
        name: `${site.nriContact.name}, ${site.nriContact.role}`,
        areaServed: gulfCountries,
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.mapsUrl,
    openingHoursSpecification: site.openingHoursSpec.map((h) => ({
      "@type": "OpeningHoursSpecification",
      ...h,
    })),
    priceRange: "Free first consultation",
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
      ...gulfCountries.map((c) => ({ "@type": "Country", name: c })),
    ],
    knowsAbout: [
      "College admission counselling",
      "Engineering admission (MHT-CET, JEE Main, CAP rounds)",
      "MBBS admission (NEET-UG counselling)",
      "MBA admission (MAH-MBA CET, CAT, CMAT)",
      "Law admission (MH-CET Law, CLAT)",
      "BBA / BMS admission",
      "Management quota (institute-level) admission",
      "NRI, OCI, PIO, DASA and CIWG admission",
      "Study abroad",
      "SAT, GRE and GMAT coaching",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Admission guidance services",
      itemListElement: services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider: { "@id": orgId } },
      })),
    },
    sameAs: [site.instagram.url],
  };
}

const orgId = `${site.url}/#organization`;

const gulfCountries = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
];

const services = [
  "Engineering admission guidance",
  "MBBS admission guidance",
  "MBA / MMS admission guidance",
  "Law admission guidance",
  "BBA / BMS admission guidance",
  "Management quota admission guidance",
  "NRI admission guidance (UAE & Gulf)",
  "Study abroad counselling",
  "SAT, GRE and GMAT coaching",
];

/** WebSite entity, linked to the organisation — rendered on every page. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.shortName,
    inLanguage: "en-IN",
    publisher: { "@id": orgId, "@type": "Organization", name: site.name },
  };
}

/** Article for the long-form guides; dateModified signals freshness to search and AI tools. */
export function articleSchema({
  headline,
  description,
  path,
  dateModified,
  about,
}: {
  headline: string;
  description: string;
  path: string;
  dateModified: string;
  about: string[];
}) {
  const org = { "@type": "Organization", "@id": orgId, name: site.name, url: `${site.url}/` };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/og-image.png"),
    inLanguage: "en-IN",
    dateModified,
    datePublished: dateModified,
    author: org,
    publisher: { ...org, logo: absoluteUrl("/assets/logo.png") },
    about: about.map((name) => ({ "@type": "Thing", name })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
