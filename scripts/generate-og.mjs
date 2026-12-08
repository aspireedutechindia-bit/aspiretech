/**
 * Generates public/og-image.png (1200×630) — the preview image shown when a page is shared
 * on WhatsApp, Facebook, LinkedIn, X, etc. Re-run after changing the logo or tagline:
 *   node scripts/generate-og.mjs
 */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const logo = readFileSync("public/assets/logo.png").toString("base64");

const arcs = [
  "M980 260 Q700 -40 420 200",
  "M980 260 Q780 40 600 110",
  "M980 260 Q900 100 800 80",
  "M980 260 Q1180 380 1080 520",
];

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="85%" cy="10%" r="70%"><stop offset="0" stop-color="#2a64ae" stop-opacity=".28"/><stop offset="1" stop-color="#2a64ae" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="5%" cy="95%" r="60%"><stop offset="0" stop-color="#93307a" stop-opacity=".18"/><stop offset="1" stop-color="#93307a" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#22529a"/><stop offset="1" stop-color="#93307a"/></linearGradient>
    <pattern id="d" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#0f1b33" fill-opacity=".08"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="#faf8f5"/>
  <rect width="1200" height="630" fill="url(#d)"/>
  <rect width="1200" height="630" fill="url(#a)"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  ${arcs.map((d) => `<path d="${d}" fill="none" stroke="#e8822a" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round" opacity=".7"/>`).join("")}
  <circle cx="980" cy="260" r="12" fill="#e8822a" stroke="#fff" stroke-width="4"/>
  <image href="data:image/png;base64,${logo}" x="80" y="70" width="300" height="86"/>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="#0f1b33">Empowering Dreams,</text>
  <text x="80" y="418" font-family="Georgia, 'Times New Roman', serif" font-size="76" font-weight="700" fill="url(#t)">Guiding Futures</text>
  <text x="82" y="490" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#46536d">MBA · Engineering · Medical admissions in Pune &amp; Mumbai</text>
  <rect x="80" y="530" width="330" height="54" rx="27" fill="#e8822a"/>
  <text x="245" y="565" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#0f1b33">Free first counselling session</text>
  <text x="1120" y="566" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#22529a">aspireedutech.in</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og-image.png");
console.log("public/og-image.png written");
