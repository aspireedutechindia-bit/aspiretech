# Aspire EduTech Services — website

The website for **aspireedutech.in**, rebuilt with Next.js (it replaces the old WordPress +
Elementor site), plus a private **admin area** where every enquiry from the website's forms is
saved as a lead.

- **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Motion ·
  Lucide icons · react-hook-form + zod · Web3Forms (email) · Neon Postgres (leads)
- **Hosting:** Vercel. All public pages are pre-rendered static HTML (as fast as a plain
  static site); only `/api/leads/` and `/admin/` run on the server.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** (download the LTS version from <https://nodejs.org>).

```bash
npm install        # first time only — installs dependencies
npm run dev        # starts the site at http://localhost:3000
```

The page reloads automatically as you edit files. Press `Ctrl + C` to stop.

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Local development server with live reload           |
| `npm run build`     | Production build (also optimises images first)      |
| `npm run preview`   | Runs the production build at http://localhost:3000  |
| `npm run images`    | Re-generates optimised images from `assets/images/` |
| `npm run lint`      | Checks the code for problems                        |
| `npm run typecheck` | Checks TypeScript types                             |
| `npm run format`    | Formats all files with Prettier                     |

---

## 2. Edit the content

All text and data live in **`src/data/`** — you rarely need to touch the page code.

| To change…                                                                             | Edit                       |
| -------------------------------------------------------------------------------------- | -------------------------- |
| Phone numbers, email, address, WhatsApp, Instagram, map, office hours, homepage stats  | `src/data/site.ts`         |
| Service cards, "why choose us", journey steps, About-page lists, values                | `src/data/services.ts`     |
| Admission programmes (MBA, engineering, medical, other): exams, steps, dates, FAQs     | `src/data/admissions.ts`   |
| College lists (engineering, MBBS, MBA, law, BBA): fees, placements, cut-offs, featured | `src/data/colleges.ts`     |
| College types, regions and route labels (safe to import in client components)          | `src/data/college-meta.ts` |
| Guides: management quota, NRI admission (quick answer, table, FAQs, review date)       | `src/data/guides.ts`       |
| College-page FAQs (written automatically from the college lists)                       | `src/data/college-faqs.ts` |
| Helplines, NRI contact, office cities, brochure trust points                           | `src/data/site.ts`         |
| Services menu entries (header, mobile menu, footer)                                    | `src/data/nav.ts`          |
| SAT / GRE / GMAT exam format, scoring, coaching details                                | `src/data/exams.ts`        |
| Study-abroad countries                                                                 | `src/data/countries.ts`    |
| Testimonials                                                                           | `src/data/testimonials.ts` |
| Case studies (success stories)                                                         | `src/data/case-studies.ts` |
| FAQs (homepage and each service page)                                                  | `src/data/faqs.ts`         |

Search the project for `TODO` to find every placeholder that still needs real information.

**Adding a testimonial:** add an entry to `src/data/testimonials.ts` (name, role, quote).
Only use real quotes from students who agreed to be featured.

**Adding a case study:** add an entry to `src/data/case-studies.ts`, then create a folder
`src/app/<your-slug>/` with a `page.tsx` — copy `src/app/case-study/page.tsx` and change the
slug inside it.

**Page-specific text** (headlines, intros) is in each page's file under `src/app/`, e.g.
`src/app/about-us/page.tsx`. SEO titles and descriptions are at the top of each of those files
(`pageMetadata({...})`).

**Adding a college:** add it to the right list in `src/data/colleges.ts` (give it a unique
`slug`). It then appears on its course page, in the apply form's college list and in the
sitemap. To show it on the homepage, add its slug to that course's `featured` list.

**Apply pop-up:** every "Apply" button (`src/components/apply/apply-button.tsx`) opens the
admission pop-up (`apply-dialog.tsx`) with the college pre-filled. It is a normal link to
`/apply/?college=<slug>`, so it still works without JavaScript or when opened in a new tab.

### Images

1. Put the original photo (JPG/PNG, ideally 1600px+ wide) in **`assets/images/`**, e.g.
   `assets/images/team-photo.jpg`.
2. Run `npm run images` (this also runs automatically on `dev` and `build`). It creates small
   AVIF/WebP versions in `public/images/` and records their sizes.
3. Use it in a page: `<Picture name="team-photo" alt="Describe the photo" sizes="100vw" />`.

To replace an existing photo, overwrite the file in `assets/images/` with the same name.
Always write a meaningful `alt` text (it matters for accessibility and Google).

**Logo:** `public/assets/logo.png` (and `logo-white.png` for the dark footer). The current
logo was taken from the old website with its watermark removed; replace both files with the
original logo artwork when you have it, then run `npm run images` to refresh the WebP copies.

**Social sharing image:** `public/og-image.png` (1200×630). To regenerate it after a logo
change: `node scripts/generate-og.mjs`.

---

## 3. Settings (environment variables)

On Vercel: Project → Settings → **Environment Variables** (then redeploy). On your computer:
copy `.env.example` to **`.env.local`**. Never commit `.env.local`.

| Variable                       | What it is                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                 | Neon Postgres connection string, where leads are stored. **Added automatically** when you connect Neon in Vercel → Storage (see section 5). |
| `ADMIN_EMAIL`                  | The email you sign in to `/admin/` with.                                                                                                    |
| `ADMIN_PASSWORD`               | The admin password — at least 10 characters; use a long, unique one.                                                                        |
| `SESSION_SECRET`               | Random text (32+ characters) that signs the login cookie. Create one with `openssl rand -base64 32`. Changing it signs everyone out.        |
| `NEXT_PUBLIC_WEB3FORMS_KEY`    | Free key from <https://web3forms.com> — each enquiry is also emailed to the address you register there.                                     |
| `NEXT_PUBLIC_GA_ID`            | Google Analytics 4 ID, e.g. `G-XXXXXXXXXX` (leave empty to disable)                                                                         |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console "HTML tag" verification code (only the `content` value)                                                               |

`NEXT_PUBLIC_…` values are built into the pages, so they need a rebuild (redeploy) to change.

**Forms keep working if one channel is down:** each enquiry is saved to the database _and_
emailed through Web3Forms at the same time; the visitor sees "sent" if either succeeds.

---

## 4. Build

```bash
npm run build
npm run preview     # then open http://localhost:3000
```

**On your computer you don't need a database:** without `DATABASE_URL`, leads are stored in a
local database file in `.data/` (PGlite — git-ignored, delete the folder to start fresh). To
try the admin locally, put `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `SESSION_SECRET` in
`.env.local` and open http://localhost:3000/admin/.

---

## 5. Deploy to Vercel (current setup)

The code lives on GitHub; Vercel builds and hosts it, and redeploys automatically on every
push to `master`. The domain's DNS stays at **Hostinger** (where it is managed today).

### First time

1. **Import the project:** <https://vercel.com/new> → sign in with GitHub → import the
   `aspire-edutech` repository. Vercel detects Next.js — keep the default settings (build
   command `npm run build`, which also generates the images).
2. **Environment variables** (Project → Settings → Environment Variables), then redeploy:
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET` — **required** for the admin login.
   - `NEXT_PUBLIC_WEB3FORMS_KEY` — enquiries are also emailed to you
     (free key from <https://web3forms.com>).
   - `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_GSC_VERIFICATION` — optional.
   - **Database:** Project → **Storage** → Create → **Neon** (Postgres, free plan) → connect
     it to this project for all environments. This adds `DATABASE_URL` for you. The tables
     are created automatically on the first enquiry or login.
3. **Check the preview address** Vercel gives you (`…vercel.app`): click through every page,
   open an Apply pop-up and send a test enquiry, then sign in at `/admin/` and check that it
   appears under **Leads**.
4. **Add the domain:** Project → Settings → **Domains** → add `aspireedutech.in` and
   `www.aspireedutech.in` (set `www` to redirect to `aspireedutech.in`). Vercel then shows the
   exact DNS records to create.
5. **Point the domain (Hostinger hPanel → Domains / DNS Zone Editor for `aspireedutech.in`):**
   - change the **A** record for `@` to the IP Vercel shows (usually `76.76.21.21`) and delete
     any other A / AAAA records for `@`;
   - change the **CNAME** for `www` to the value Vercel shows (e.g. `cname.vercel-dns.com`);
   - **do not touch the MX, TXT (SPF/DKIM) or other email records** — email keeps working.

   DNS changes take from a few minutes to a few hours. Vercel issues the HTTPS certificate
   automatically once the records are correct.

6. **Test the live site** — see the checklist below. If something is badly wrong, put the old
   A / CNAME values back in Hostinger and the WordPress site returns.
7. **After a few weeks without problems:** take a final backup of the WordPress site in
   Hostinger, then delete it (old WordPress installs are a security risk).

`next.config.ts` carries the redirects from old WordPress addresses, the trailing-slash rule,
image caching and security headers.

### Later updates

Edit → commit → `git push`. Vercel rebuilds and publishes in a minute or two; every pull
request also gets its own preview address.

---

## 6. Admin: your leads

Open **https://aspireedutech.in/admin/** and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`
(`/login` also takes you there). The admin is private: it is hidden from Google and AI
crawlers, and every page and download checks the login.

- **Dashboard** — total leads, today, last 7 and 30 days, new (not yet contacted) leads,
  follow-ups due, unassigned leads, repeat enquiries, and breakdowns by status, source,
  counsellor, course, form and landing page. Click any number to see those leads.
- **Leads** — every apply and contact form, latest activity first, with the form used
  ("Apply pop-up", "Contact page" …), the page the visit **landed on** and the **source**
  (Google, Google Ads, Instagram, Facebook, WhatsApp, YouTube, AI assistant, Referral, Direct).
  Search and filter by status, course, seat type, form, source, counsellor, repeat enquiries,
  date range or "follow-up due". One tap to **call**, **WhatsApp** or **email** a student.
  Admins tick leads and **Assign / update** them to a counsellor in one go.
- **One lead per phone number** — when the same number sends another form, it is added to that
  lead's **enquiry history** ("Also asked about: BBA – Symbiosis") instead of becoming a
  duplicate, and the lead moves back to the top. A lead marked "Not interested" is reopened.
- **A lead's page** — the details they sent, where they came from, the enquiry history,
  **status** (New, Not picked, Call back later, Contacted, Interested, Counselling booked,
  Admitted, Not interested, Wrong number / spam), who it is **assigned to**, a **follow-up
  date** and **notes**.
- **Team** (admins) — add counsellors and admins with their own email and password.
  Counsellors see and update only the leads assigned to them; they can't export, delete or
  assign. Changing a role, turning off a sign-in or setting a new password signs that person
  out everywhere. Leads of a removed member become unassigned. Everyone can change their own
  password under **My account**.
- **Export CSV** (admins) — downloads the leads you are looking at (with the current filters),
  including source, campaign tags and counsellor, for Excel or Google Sheets.
- **Dark mode** and **Refresh** are in the sidebar and header.

Where a lead came from is read from the visit's first page (kept in the browser tab only, no
cookies): campaign tags (`?utm_source=…`), ad clicks, or the site the visitor came from.
WhatsApp and many apps send no referrer, so links you share there should carry a tag, e.g.
`https://aspireedutech.in/mba-admission/?utm_source=whatsapp&utm_campaign=dec-broadcast`.

Security: the **owner** signs in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from Vercel (change the
password there and redeploy); team passwords are stored only as scrypt hashes. After 8 wrong
passwords from one address, sign-in is blocked for 15 minutes. A login lasts 7 days; **Log
out** on shared computers. Spam protection on the forms: a hidden honeypot field, and at most
5 enquiries per visitor every 10 minutes.

## 7. After launch: Google

1. **Search Console** (<https://search.google.com/search-console>): add the property
   `https://aspireedutech.in`, verify with the HTML-tag method (put the code in
   `NEXT_PUBLIC_GSC_VERIFICATION`, rebuild, upload) or via DNS.
2. **Submit the sitemap:** `https://aspireedutech.in/sitemap.xml`.
3. Use **URL Inspection → Request indexing** for the homepage and main service pages.
4. Check **PageSpeed Insights** (<https://pagespeed.web.dev>) for the live site — this is the
   authoritative performance score (local Lighthouse runs vary a lot with the computer's load).
5. Update the **Google Business Profile** website link if needed — and make sure its name,
   address and phone match the website exactly.
6. **Bing Webmaster Tools** (<https://www.bing.com/webmasters>): import the site from Search
   Console and submit the sitemap. Bing's index also feeds ChatGPT search and Microsoft Copilot.

### Being found by AI assistants (AEO / GEO)

The site is set up to be read, understood and quoted by answer engines and AI assistants
(ChatGPT, Claude, Perplexity, Gemini, Copilot, Google AI Overviews):

- **`/llms.txt`** and **`/llms-full.txt`** — plain-text summaries of the business, every college
  list with its figures, the guides and FAQs. Generated from `src/data/` on every build.
- **`robots.txt`** explicitly allows search and AI crawlers (list in `src/app/robots.ts`).
- **Structured data** on every page: the organisation (address, phones, NRI contact, services,
  areas served incl. the Gulf), the website, breadcrumbs, FAQs, college lists, and `Article`
  with a review date on the guides.
- **Answer-first pages:** the guides open with a short "Quick answer" and key facts; headings are
  phrased as the questions people ask; the About page has an "at a glance" fact sheet.

To keep this working: update the `reviewed` date in `src/data/guides.ts` when you check a guide,
refresh college fees and cut-offs each admission year, and keep phone numbers and the address
identical everywhere (website, Google Business Profile, Instagram, directories).

---

## 8. Project structure

```
assets/images/          original photos (input for the image optimiser)
public/                 files copied as-is: logo, og-image, generated images
scripts/                image optimiser, OG-image generator
src/app/(site)/         the public pages, one folder per URL (with header and footer)
src/app/admin/          admin login, dashboard, leads, team, account, CSV export
src/app/api/leads/      receives form submissions and saves them as leads
src/app/                root layout, 404, sitemap, robots, llms.txt
src/proxy.ts            sends signed-out visitors from /admin/ to the login page
src/components/
  layout/               header, footer, mobile menu, top bar, WhatsApp/call dock
  sections/             page sections (hero, services, FAQ, CTA, inner-page blocks)
  contact/              enquiry form, contact cards, map
  motion/               scroll reveals, counters
  shared/ ui/           picture, icons, flags, buttons, inputs, sheet (shadcn/ui)
src/data/               ALL editable content (see section 2)
src/lib/                SEO helpers, structured data (JSON-LD), form sending, utilities
src/lib/server/         server-only: database, leads, team accounts, sign-in, traffic sources
```

### Performance notes (for developers)

- Every public page is pre-rendered HTML; JavaScript only adds interactivity.
- Heavier pieces load on demand: the mobile menu drawer (on first tap), the homepage enquiry
  form (as you scroll towards it), form validation (on first use), the Google map (when
  scrolled into view or clicked), and the Motion animation engine (when a counter is visible).
- Scroll reveals are CSS-driven and never hide content before JavaScript runs.
- Images are AVIF/WebP in several sizes with fixed dimensions (no layout shift).
- `prefers-reduced-motion` turns off animations site-wide.
