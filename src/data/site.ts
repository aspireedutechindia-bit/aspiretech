/**
 * Central business information. Edit text here — components read from this file.
 */

export const site = {
  name: "Aspire EduTech Services",
  shortName: "Aspire EduTech",
  tagline: "Empowering Dreams, Guiding Futures",
  description:
    "Aspire EduTech Services is a Pune-based admission consultancy with 20+ years of experience, helping students across Maharashtra — and NRI students from the Gulf — secure admission to top engineering, medical, law, MBA and BBA colleges in Pune, Mumbai and across India, through merit and management quota seats. Plus study abroad guidance and SAT, GRE and GMAT coaching.",
  /** Short default meta description (≤ 160 characters, so search results show it whole). */
  metaDescription:
    "Admission consultants in Wakad, Pune: 20+ years, 5340+ admissions — engineering, MBBS, MBA, law and BBA, merit or management quota. Free first advisory meet.",
  url: "https://aspireedutech.in",
  locale: "en_IN",
  foundingNote: "20+ years of education consulting",
  // From the January 2026 brochure ("20+ years of experience").
  experienceYears: 20,
  /** Brochure strapline. */
  mission: "Moulding aspiring students into outstanding engineers, doctors & lawyers",

  // Shown in the header, footer and menus. The first one is the main number (call buttons,
  // Google's business details).
  phones: [
    { display: "+91 87673 31852", tel: "+918767331852" },
    { display: "+91 92701 43334", tel: "+919270143334" },
  ],
  /**
   * Further helplines from the January 2026 brochure, listed on the contact page.
   * TODO-review: the brochure's front page also prints "927014334" (9 digits) — assumed to be
   * +91 92701 43334 above. Please confirm these numbers are current.
   */
  helplines: [
    { display: "+91 72181 33538", tel: "+917218133538" },
    { display: "+91 93227 37690", tel: "+919322737690" },
    { display: "+91 81081 09581", tel: "+918108109581" },
    { display: "+91 79033 34159", tel: "+917903334159" },
  ],
  /** Contact for NRI / Gulf students (from the "Study in India" flyer). */
  nriContact: {
    name: "Amit Kumar",
    role: "Business Development Manager",
    display: "+91 87673 31852",
    tel: "+918767331852",
    whatsapp: "918767331852",
  },
  /** Brochure: headquarters in Wakad, Pune; "14+ offices across India" in these cities. */
  officeCities: ["Pune", "Mumbai", "Delhi", "Kota", "Bengaluru", "Chennai", "Patna", "Ranchi"],
  whatsapp: {
    number: "918767331852",
    display: "+91 87673 31852",
    defaultMessage:
      "Hi Aspire EduTech! I'd like to book a free counselling session. Please share the available slots.",
  },
  email: "aspireedutech.india@gmail.com",
  instagram: {
    handle: "@aspireedutech.india",
    url: "https://www.instagram.com/aspireedutech.india",
  },

  address: {
    line1: "327, Third Floor, The Address Commercia",
    line2: "Shankar Kalate Nagar, Wakad",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411057",
    country: "IN",
    countryName: "India",
  },
  // TODO: verify exact coordinates of the office (right-click the pin in Google Maps → copy).
  geo: { latitude: 18.5991, longitude: 73.7626 },
  mapsUrl: "https://maps.app.goo.gl/7x6jD8zZpGkvfRiy9",
  mapEmbedUrl:
    "https://www.google.com/maps?q=The+Address+Commercia,+Shankar+Kalate+Nagar,+Wakad,+Pune+411057&output=embed",

  // TODO: replace with your real office hours.
  officeHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" },
    { days: "Sunday", hours: "By appointment" },
  ],
  // Machine-readable version of the hours above (used in JSON-LD). Keep in sync.
  openingHoursSpec: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city} - ${site.address.postalCode}, ${site.address.region}, ${site.address.countryName}`;

export function whatsappUrl(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const primaryPhone = site.phones[0];

/** Homepage counters — from the January 2026 brochure. */
export const stats = [
  { value: 5340, suffix: "+", label: "Successful admissions" },
  { value: 20, suffix: "+", label: "Years of experience" },
  { value: 99, suffix: "%", label: "Success rate" },
  { value: 14, suffix: "+", label: "Offices across India" },
] as const;

/** Brochure promises, shown as ticks. "Guaranteed admissions" is deliberately left out. */
export const trustPoints = ["100% legal process", "Transparent fees", "Merit & management quota"];

export type NavLink = { label: string; href: string; description?: string };

export const testPrepLinks: NavLink[] = [
  { label: "SAT Preparation", href: "/sat-preparation/", description: "Undergraduate admissions" },
  { label: "GRE Preparation", href: "/gre-preparation/", description: "Master's & PhD programmes" },
  { label: "GMAT Preparation", href: "/gmat-preparation/", description: "MBA & business schools" },
];

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  // "Services" dropdown is rendered between these (see SiteHeader).
  { label: "Colleges", href: "/colleges/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Contact", href: "/contact/" },
];

export const bookingHref = "/contact/#enquiry";
