/**
 * Builds /llms.txt and /llms-full.txt (https://llmstxt.org): plain-Markdown summaries of the
 * site for AI assistants and answer engines, generated from the same data as the pages so
 * they never drift out of date.
 */
import { programmes } from "@/data/admissions";
import { collegesDisclaimer, examsFor, regionLabels, routeLabels, streams } from "@/data/colleges";
import { countries } from "@/data/countries";
import { exams } from "@/data/exams";
import { homeFaqs } from "@/data/faqs";
import { guides } from "@/data/guides";
import { fullAddress, site, stats, trustPoints } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

const statLine = stats
  .map((s) => `${s.value}${s.suffix} ${s.label.charAt(0).toLowerCase() + s.label.slice(1)}`)
  .join(", ");

function header() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.name} is a college admission consultancy headquartered in Wakad, Pune, India, with ${site.experienceYears}+ years of experience. It helps students across Maharashtra — and NRI, OCI, PIO and CIWG students in the UAE and Gulf countries — get admission to engineering, MBBS, MBA, law and BBA colleges in Pune, Mumbai and across India, through merit rounds or the management quota (paid seats), with a 100% legal and transparent process. It also offers study abroad counselling and SAT, GRE and GMAT coaching.`,
    "",
    `Key facts: ${statLine}. Offices in ${site.officeCities.join(", ")}. Promise: ${trustPoints.join(", ")}; no fake promises. The first advisory meet is free (by prior appointment).`,
    "",
    `Contact: phone ${site.phones.map((p) => p.display).join(" / ")}; WhatsApp ${site.whatsapp.display}; email ${site.email}; address ${fullAddress}. NRI / Gulf enquiries: ${site.nriContact.name}, ${site.nriContact.role}, WhatsApp ${site.nriContact.display}.`,
  ];
}

export function llmsTxt() {
  return [
    ...header(),
    "",
    "## Admission guidance",
    link("Admission counselling overview", "/admission-counselling/"),
    ...programmes.map((p) => link(p.label, p.href, p.summary)),
    "",
    "## Guides",
    ...guides.map((g) => link(g.seo.title, g.href, g.quickAnswer)),
    "",
    "## College lists (fees, placements, cut-offs)",
    link("All colleges", "/colleges/"),
    ...streams.map((s) =>
      link(`Top ${s.title}`, s.href, `${s.colleges.length} colleges. ${s.intro}`),
    ),
    link("Apply for admission", "/apply/", "Free application form; a counsellor calls back"),
    "",
    "## Study abroad and test prep",
    link("Study abroad", "/study-abroad/", countries.map((c) => c.name).join(", ")),
    ...exams.map((e) => link(`${e.name} preparation`, e.href, e.cardText)),
    "",
    "## About and contact",
    link("About us", "/about-us/"),
    link("Contact", "/contact/"),
    "",
    "## Optional",
    link("Full details for AI assistants (all colleges, guides and FAQs)", "/llms-full.txt"),
    link("Sitemap", "/sitemap.xml"),
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  const out: string[] = [...header(), ""];

  out.push("## Services", "");
  for (const p of programmes) {
    out.push(`### ${p.title}`, "", p.summary, "", `Exams and processes: ${p.exams.join(", ")}.`);
    if (p.quick) out.push("", `**Quick answer** (reviewed ${p.quick.reviewed}): ${p.quick.answer}`);
    out.push(`Page: ${absoluteUrl(p.href)}`, "");
  }
  out.push(
    "### Study abroad",
    "",
    `Counselling for ${countries.map((c) => c.name).join(", ")} — shortlisting, applications, SOPs, scholarships and visas. Page: ${absoluteUrl("/study-abroad/")}`,
    "",
    "### Test preparation",
    "",
    `${exams.map((e) => `${e.name} (${e.fullName})`).join(", ")} coaching. Page: ${absoluteUrl("/test-prep/")}`,
    "",
  );

  for (const g of guides) {
    out.push(`## ${g.title}`, "", `Source: ${absoluteUrl(g.href)} (reviewed ${g.reviewed})`, "");
    out.push(`**Quick answer:** ${g.quickAnswer}`, "");
    out.push(
      `| ${g.table.columns.join(" | ")} |`,
      `|${g.table.columns.map(() => " --- ").join("|")}|`,
    );
    for (const r of g.table.rows) out.push(`| ${r.join(" | ")} |`);
    out.push("");
    for (const s of g.sections) {
      out.push(`### ${s.q}`, "", ...s.paragraphs.flatMap((p) => [p, ""]));
      if (s.bullets) out.push(...s.bullets.map((b) => `- ${b}`), "");
    }
    out.push("### FAQs", "");
    for (const f of g.faqs) out.push(`**${f.q}** ${f.a}`, "");
  }

  out.push("## College lists", "", collegesDisclaimer, "");
  for (const s of streams) {
    out.push(`### ${s.title}`, "", `Courses: ${s.label}. Source: ${absoluteUrl(s.href)}`, "");
    for (const c of s.colleges) {
      const facts = [
        `${c.area ? `${c.area}, ` : ""}${c.city}${c.region === c.city ? "" : ` (${regionLabels[c.region]})`}`,
        c.courses.join(", "),
        c.route && routeLabels[c.route],
        `exams: ${examsFor(s, c).join(", ")}`,
        c.fees && `fees: ${c.fees}`,
        c.placement && `placement: ${c.placement}`,
        c.cutoff && `cut-off: ${c.cutoff}`,
        c.workEx && `work experience: ${c.workEx}`,
        c.note,
      ].filter(Boolean);
      out.push(
        `- **${c.name}**${c.short && !c.name.includes(c.short) ? ` (${c.short})` : ""} — ${facts.join("; ")}`,
      );
    }
    out.push("");
  }

  out.push("## Frequently asked questions", "");
  for (const f of homeFaqs) out.push(`**${f.q}** ${f.a}`, "");

  return out.join("\n");
}
