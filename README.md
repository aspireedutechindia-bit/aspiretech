# Aspire EduTech Services — website

The website for **aspireedutech.in**, rebuilt as a fast static site (it replaces the old
WordPress + Elementor site). It is built with Next.js, but the output is plain HTML, CSS,
JavaScript and images — no database, no PHP, nothing to update or patch on the server.

- **Stack:** Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · shadcn/ui ·
  Motion · Lucide icons · react-hook-form + zod · Web3Forms
- **Output:** the `out/` folder — upload its contents to your hosting and you're done.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** (download the LTS version from <https://nodejs.org>).

```bash
npm install        # first time only — installs dependencies
npm run dev        # starts the site at http://localhost:3000
```

The page reloads automatically as you edit files. Press `Ctrl + C` to stop.

| Command             | What it does                                               |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Local development server with live reload                  |
| `npm run build`     | Production build into `out/` (also optimises images first) |
| `npm run preview`   | Serves the built `out/` folder at http://localhost:3000    |
| `npm run images`    | Re-generates optimised images from `assets/images/`        |
| `npm run lint`      | Checks the code for problems                               |
| `npm run typecheck` | Checks TypeScript types                                    |
| `npm run format`    | Formats all files with Prettier                            |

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

Copy `.env.example` to **`.env.local`** and fill in the values. They are built into the site,
so **run `npm run build` again after changing them.**

| Variable                       | What it is                                                                                                                                                                       |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY`    | Free key from <https://web3forms.com> — enquiries are emailed to the address you register there. **Until this is set the form shows an error and asks people to call/WhatsApp.** |
| `NEXT_PUBLIC_GA_ID`            | Google Analytics 4 ID, e.g. `G-XXXXXXXXXX` (leave empty to disable)                                                                                                              |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console "HTML tag" verification code (only the `content` value)                                                                                                    |

---

## 4. Build

```bash
npm run build
```

This creates the **`out/`** folder — the complete website. Check it locally before uploading:

```bash
npm run preview     # then open http://localhost:3000
```

> Building on Windows: a small post-build step (`scripts/fix-export-segments.mjs`) fixes the
> file names of Next.js's page-prefetch files, which come out wrong on Windows. It runs
> automatically after `npm run build`; you don't need to do anything.

---

## 5. Deploy to Vercel (current setup)

The code lives on GitHub; Vercel builds and hosts it, and redeploys automatically on every
push to `master`. The domain's DNS stays at **Hostinger** (where it is managed today).

### First time

1. **Import the project:** <https://vercel.com/new> → sign in with GitHub → import the
   `aspire-edutech` repository. Vercel detects Next.js — keep the default settings (build
   command `npm run build`, which also generates the images).
2. **Environment variables** (Project → Settings → Environment Variables), then redeploy:
   - `NEXT_PUBLIC_WEB3FORMS_KEY` — **required** for the contact and apply forms
     (free key from <https://web3forms.com>).
   - `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_GSC_VERIFICATION` — optional.
3. **Check the preview address** Vercel gives you (`…vercel.app`): click through every page,
   open an Apply pop-up and send a test enquiry.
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

`vercel.json` carries the redirects from old WordPress addresses, the trailing-slash rule,
image caching and security headers (Vercel's equivalent of `.htaccess`).

### Later updates

Edit → commit → `git push`. Vercel rebuilds and publishes in a minute or two; every pull
request also gets its own preview address.

### Alternative: Apache / LiteSpeed hosting (Hostinger, GoDaddy cPanel)

The site can also be uploaded as plain files to any Apache or LiteSpeed host, where
`public/.htaccess` takes over the role of `vercel.json`. The steps below describe that route.

#### First time: switch over safely from WordPress

Do this at a quiet time (e.g. late evening). Nothing here is hard to undo **as long as you
make the backups first.**

1. **Back up the WordPress site — files and database.**
   - cPanel → **Backup** (or Backup Wizard) → download a **full backup**, _or_
   - cPanel → **File Manager** → select everything in `public_html` → **Compress** → download
     the zip; and cPanel → **phpMyAdmin** → select the WordPress database → **Export** → download.
   - Keep these downloads safe until the new site has been live for a few weeks.
2. **Build the new site** on your computer: `npm run build`, then `npm run preview` and click
   through every page once.
3. **Zip the build:** open the `out/` folder, select **everything inside it** (not the folder
   itself) and compress it to `site.zip`. Make sure the hidden file **`.htaccess`** is included
   (on Windows: View → Show → Hidden items).
4. **Move WordPress aside (don't delete yet):** cPanel → File Manager → `public_html` →
   create a folder `old-wordpress` and move all existing files into it.
5. **Upload:** in `public_html`, click **Upload**, choose `site.zip`, then right-click it →
   **Extract**. Delete `site.zip` afterwards. `public_html` should now contain `index.html`,
   `404.html`, `.htaccess`, `_next/`, `images/`, `about-us/` and so on.
   (In File Manager, enable _Settings → Show Hidden Files_ to see `.htaccess`.)
6. **Test the live site** (on phone and computer):
   - [ ] Home and every menu page open; the Services menu works.
   - [ ] `http://` and `www.` addresses redirect to `https://aspireedutech.in/`.
   - [ ] Old links redirect: e.g. `/wp-admin`, `/contact-us/`, `/sat`. Old case-study pages (`/case-study/`, `/case-studies-2/`, `/case-studies-3/`) keep their addresses.
   - [ ] A made-up address (e.g. `/xyz`) shows the custom 404 page.
   - [ ] Send a test enquiry through the contact form and confirm the email arrives.
   - [ ] Call, WhatsApp and map links work.
7. **If something is badly wrong:** move the new files out and the contents of
   `old-wordpress` back into `public_html` — the old site is back immediately.
8. **After a week or two without problems:** delete `old-wordpress` and the WordPress
   database (keep your downloaded backup). Leaving WordPress files on the server is a security
   risk.

#### Later updates (Apache hosting)

Edit → `npm run build` → zip the contents of `out/` → upload to `public_html` → extract,
overwriting existing files. HTML is never cached by the browser (see `.htaccess`), so changes
show up right away.

#### SSL and DNS

The domain must keep pointing to the same hosting account and HTTPS must stay active
(cPanel → **SSL/TLS Status** / AutoSSL). If you move hosting, update the domain's DNS
**A record** to the new server and wait for SSL to be issued before going live.

#### What `.htaccess` does

`public/.htaccess` is copied into the build automatically. It:

- forces **HTTPS** and the address without `www`;
- sends visitors from old WordPress addresses (`wp-admin`, `/feed`, `/category/…`, the demo
  blog posts, `?p=123` links, `/contact-us`, `/about`, `/sat` etc.) to the right new page with
  a permanent (301) redirect, so Google rankings and old links carry over;
- shows the custom **404** page for unknown addresses;
- turns on **compression** (Brotli/gzip) and sensible **browser caching**;
- adds basic **security headers**.

`Strict-Transport-Security` (HSTS) is included but commented out — enable it once HTTPS has
worked without problems for a few weeks.

---

## 6. After launch: Google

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

## 7. Project structure

```
assets/images/          original photos (input for the image optimiser)
public/                 files copied as-is: .htaccess, logo, og-image, generated images
scripts/                image optimiser, OG-image generator, post-build fix
src/app/                one folder per page (URL), plus layout, 404, sitemap, robots
src/components/
  layout/               header, footer, mobile menu, top bar, WhatsApp/call dock
  sections/             page sections (hero, services, FAQ, CTA, inner-page blocks)
  contact/              enquiry form, contact cards, map
  motion/               scroll reveals, counters
  shared/ ui/           picture, icons, flags, buttons, inputs, sheet (shadcn/ui)
src/data/               ALL editable content (see section 2)
src/lib/                SEO helpers, structured data (JSON-LD), utilities
```

### Performance notes (for developers)

- Every page is pre-rendered HTML; JavaScript only adds interactivity.
- Heavier pieces load on demand: the mobile menu drawer (on first tap), the homepage enquiry
  form (as you scroll towards it), form validation (on first use), the Google map (when
  scrolled into view or clicked), and the Motion animation engine (when a counter is visible).
- Scroll reveals are CSS-driven and never hide content before JavaScript runs.
- Images are AVIF/WebP in several sizes with fixed dimensions (no layout shift).
- `prefers-reduced-motion` turns off animations site-wide.
