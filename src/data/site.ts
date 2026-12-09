/**
 * Central business information. Edit text here — components read from this file.
 */

export const site = {
  name: "Aspire EduTech Services",
  shortName: "Aspire EduTech",
  tagline: "Empowering Dreams, Guiding Futures",
  description:
    "Aspire EduTech Services is a Pune-based education consultancy with 10+ years of experience, helping students across Maharashtra secure admission to top colleges in Pune and Mumbai for MBA, engineering, medical and other programmes — plus study abroad guidance and SAT, GRE and GMAT coaching.",
  url: "https://aspireedutech.in",
  locale: "en_IN",
  foundingNote: "10+ years of education consulting",
  experienceYears: 10,

  phones: [
    { display: "+91 92701 43334", tel: "+919270143334" },
    { display: "+91 87673 31852", tel: "+918767331852" },
  ],
  whatsapp: {
    number: "919270143334",
    display: "+91 92701 43334",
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

/**
 * Homepage counters.
 * TODO: confirm these figures — they are copied from the old About page
 * ("1000+ Students Placed Abroad", 90% Success Rate, 88% Success Admission, 95% Satisfied Student).
 */
export const stats = [
  { value: 1000, suffix: "+", label: "Students placed abroad" },
  { value: 90, suffix: "%", label: "Success rate" },
  { value: 88, suffix: "%", label: "Admission success" },
  { value: 95, suffix: "%", label: "Satisfied students" },
] as const;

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
