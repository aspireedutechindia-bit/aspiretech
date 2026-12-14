/**
 * The admission calendar at /admission-calendar/ (one permanent address, updated every year).
 *
 * Status:
 * - announced: the exam body published the dates (the CET Cell's schedule is still marked
 *   "tentative" by the Cell itself, so the page says so).
 * - expected: not announced yet; the usual time of year, based on past years.
 *
 * Sources checked on 14 Dec 2026 (news reports of the official notices — confirm on the
 * official sites before each update): State CET Cell tentative schedule of 16 Nov 2026
 * (MHT-CET, MAH-MBA/MMS CET, MAH-LLB CETs, MAH-BBA/BCA CET); NTA exam calendar (JEE Main);
 * IIM CAT 2026 bulletin (result "by the first week of January"). NEET-UG 2027 not announced.
 */

export type CalendarStatus = "announced" | "expected";

export type CalendarEvent = {
  what: string;
  when: string;
  status: CalendarStatus;
  /** Short extra detail. */
  note?: string;
};

export type CalendarGroup = {
  key: string;
  title: string;
  /** Related admission page. */
  href: string;
  linkLabel: string;
  events: CalendarEvent[];
  /** Where to confirm the dates. */
  official: string;
};

export const calendarUpdated = "2026-12-14";

export const statusLabels: Record<CalendarStatus, string> = {
  announced: "Announced (tentative)",
  expected: "Expected",
};

export const calendar: CalendarGroup[] = [
  {
    key: "mba",
    title: "MBA / MMS",
    href: "/mba-admission/",
    linkLabel: "MBA admission guide",
    official: "iimcat.ac.in · cetcell.mahacet.org",
    events: [
      {
        what: "CAT 2026 result",
        when: "Late Dec 2026 – first week of Jan 2027",
        status: "expected",
        note: "The CAT bulletin says by the first week of January.",
      },
      { what: "MAH-MBA/MMS CET 2027 — attempt 1", when: "28–30 Jan 2027", status: "announced" },
      { what: "MAH-MBA/MMS CET 2027 — attempt 2", when: "1–3 Apr 2027", status: "announced" },
      { what: "MAH-CET result and CAP registration", when: "May – Jun 2027", status: "expected" },
      {
        what: "MBA CAP rounds and institute-level rounds",
        when: "Jul – Sep 2027",
        status: "expected",
      },
    ],
  },
  {
    key: "engineering",
    title: "Engineering (B.E. / B.Tech)",
    href: "/engineering-admission/",
    linkLabel: "Engineering admission guide",
    official: "jeemain.nta.nic.in · cetcell.mahacet.org",
    events: [
      {
        what: "JEE Main 2027 — session 1",
        when: "Late Jan 2027",
        status: "announced",
        note: "Check the exact shift dates on jeemain.nta.nic.in.",
      },
      { what: "JEE Main 2027 — session 2", when: "Apr 2027", status: "announced" },
      { what: "MHT-CET 2027 (PCM) — attempt 1", when: "16–26 Apr 2027", status: "announced" },
      { what: "MHT-CET 2027 (PCM) — attempt 2", when: "10–15 May 2027", status: "announced" },
      { what: "JoSAA counselling (NITs, IIITs, IITs)", when: "Jun – Jul 2027", status: "expected" },
      {
        what: "MHT-CET result, CAP registration and CAP rounds",
        when: "Jun – Sep 2027",
        status: "expected",
      },
    ],
  },
  {
    key: "medical",
    title: "Medical (NEET-UG)",
    href: "/medical-admission/",
    linkLabel: "NEET admission guide",
    official: "neet.nta.nic.in · mcc.nic.in · cetcell.mahacet.org",
    events: [
      { what: "NEET-UG 2027 registration", when: "Feb – Mar 2027", status: "expected" },
      {
        what: "NEET-UG 2027 exam",
        when: "May 2027",
        status: "expected",
        note: "Not announced yet. In past years it was held in early May.",
      },
      {
        what: "MHT-CET 2027 (PCB, for pharmacy and allied courses)",
        when: "8–13 Apr and 6–8 May 2027",
        status: "announced",
      },
      { what: "NEET-UG result", when: "Jun 2027", status: "expected" },
      {
        what: "All India (MCC) and Maharashtra state counselling",
        when: "Jul – Oct 2027",
        status: "expected",
      },
    ],
  },
  {
    key: "law",
    title: "Law (LLB)",
    href: "/law-admission/",
    linkLabel: "Law admission guide",
    official: "cetcell.mahacet.org · consortiumofnlus.ac.in",
    events: [
      {
        what: "MAH-LLB 5-year CET 2027 — attempt 1",
        when: "28–29 Mar 2027",
        status: "announced",
      },
      { what: "MAH-LLB 5-year CET 2027 — attempt 2", when: "24 May 2027", status: "announced" },
      { what: "MAH-LLB 3-year CET 2027", when: "4–5 May 2027", status: "announced" },
      { what: "Law CAP rounds (Maharashtra)", when: "Jul – Sep 2027", status: "expected" },
      {
        what: "CLAT 2028 (national law universities)",
        when: "Dec 2027",
        status: "expected",
        note: "CLAT is usually held in December for the next year's admission.",
      },
    ],
  },
  {
    key: "bba",
    title: "BBA / BMS / BCA",
    href: "/bba-admission/",
    linkLabel: "BBA admission guide",
    official: "cetcell.mahacet.org",
    events: [
      {
        what: "MAH-BBA/BCA/BMS/BBM CET 2027 — attempt 1",
        when: "28–30 Apr 2027",
        status: "announced",
      },
      {
        what: "MAH-BBA/BCA/BMS/BBM CET 2027 — attempt 2",
        when: "27–28 May 2027",
        status: "announced",
      },
      {
        what: "Private-university tests (e.g. SET, NPAT)",
        when: "Jan – May 2027",
        status: "expected",
      },
      { what: "CAP rounds and institute-level rounds", when: "Jun – Aug 2027", status: "expected" },
    ],
  },
];
