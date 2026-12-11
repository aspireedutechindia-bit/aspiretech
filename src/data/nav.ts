/**
 * Menu entries for the header, mobile menu and footer. Kept separate from the full
 * programme content (src/data/admissions.ts) so the browser only downloads what menus need.
 * Keep labels and links in sync with `programmes` in admissions.ts.
 */
import {
  BadgeIndianRupee,
  BookOpenCheck,
  Globe,
  BriefcaseBusiness,
  Cog,
  GraduationCap,
  type LucideIcon,
  Plane,
  Stethoscope,
} from "lucide-react";

export type MenuItem = { label: string; href: string; description: string; icon: LucideIcon };

export const admissionOverviewHref = "/admission-counselling/";

export const admissionMenu: MenuItem[] = [
  {
    label: "MBA / MMS",
    href: "/mba-admission/",
    description: "MAH-CET · CAT · CMAT · CAP rounds",
    icon: BriefcaseBusiness,
  },
  {
    label: "Engineering",
    href: "/engineering-admission/",
    description: "MHT-CET · JEE Main · CAP · JoSAA",
    icon: Cog,
  },
  {
    label: "Medical (NEET)",
    href: "/medical-admission/",
    description: "MBBS · BDS · AYUSH counselling",
    icon: Stethoscope,
  },
  {
    label: "Other programmes",
    href: "/other-admissions/",
    description: "Pharmacy · Law · BBA/BCA · Nursing",
    icon: GraduationCap,
  },
];

export const abroadMenu: MenuItem[] = [
  {
    label: "Study Abroad",
    href: "/study-abroad/",
    description: "USA · UK · Canada · Australia · Europe",
    icon: Plane,
  },
  {
    label: "Test Preparation",
    href: "/test-prep/",
    description: "SAT · GRE · GMAT coaching",
    icon: BookOpenCheck,
  },
];

/** Answer-style guides (src/data/guides.ts). */
export const guideMenu: MenuItem[] = [
  {
    label: "Management quota",
    href: "/management-quota-admission/",
    description: "Paid seats · legal process · FAQs",
    icon: BadgeIndianRupee,
  },
  {
    label: "NRI admission (UAE & Gulf)",
    href: "/nri-admission/",
    description: "DASA · CIWG · NRI / OCI / PIO quota",
    icon: Globe,
  },
];
