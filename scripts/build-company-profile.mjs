/**
 * Builds the downloadable company profile PDF from scripts/company-profile/profile.html.
 *
 *   npm run build:profile
 *
 * Output: public/docs/hh-marine-company-profile.pdf (the file the website links to).
 * The client's original document is kept unchanged at docs/source/hh-marine-company-profile-original.pdf.
 *
 * Needs Playwright with Chromium, which is NOT a project dependency (the website build does not use it):
 *   npm install --no-save playwright && npx playwright install chromium
 * The generated PDF is committed, so this only needs running when the profile design changes.
 */
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "scripts/company-profile");
const build = path.join(dir, ".build");
const out = path.join(root, "public/docs/hh-marine-company-profile.pdf");

// Illustrative stock photographs already used on the website, resized for print (about 220 to 290 dpi).
const photos = [
  { from: "src/assets/images/ship-dock.jpg", to: "cover.jpg", width: 1800 },
  { from: "src/assets/images/hero-port.jpg", to: "band.jpg", width: 2000 },
  { from: "src/assets/images/port-cranes.jpg", to: "figure.jpg", width: 1700 },
];

await mkdir(build, { recursive: true });
for (const p of photos) {
  await sharp(path.join(root, p.from))
    .resize({ width: p.width, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: false })
    .toFile(path.join(build, p.to));
}

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium");
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(dir, "profile.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
await browser.close();

const { size } = await stat(out);
console.log(`Company profile written to ${path.relative(root, out)} (${(size / 1024).toFixed(0)} KB)`);
