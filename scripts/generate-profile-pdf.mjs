/** Build-only renderer. Prints the real Overview route, never a second copy of its text. */
import { mkdir, rename, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import puppeteer from "puppeteer-core";
import { PDFDocument } from "pdf-lib";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(root, "dist/public/downloads/synthya-company-profile-ko.pdf");
const pending = `${output}.pending`;
let server;
let browser;
try {
  server = await preview({ configFile: resolve(root, "vite.config.ts"), preview: { host: "127.0.0.1", port: 0, open: false } });
  const address = server.httpServer.address();
  if (!address || typeof address === "string") throw new Error("PDF preview server did not start.");
  const origin = `http://127.0.0.1:${address.port}`;
  const sourceResponse = await fetch(`${origin}/ko/overview`);
  if (!sourceResponse.ok) throw new Error(`Profile source returned ${sourceResponse.status} at ${origin}.`);
  let options = { headless: true };
  if (process.env.PDF_CHROME_EXECUTABLE) {
    options.executablePath = process.env.PDF_CHROME_EXECUTABLE;
  } else if (process.platform === "linux") {
    const { default: chromium } = await import("@sparticuz/chromium");
    options = { headless: "shell", args: chromium.args, executablePath: await chromium.executablePath() };
  } else {
    options.channel = "chrome";
  }
  browser = await puppeteer.launch(options);
  const page = await browser.newPage();
  const errors = [];
  page.on("requestfailed", request => { if (request.isNavigationRequest()) errors.push(`${request.url()}: ${request.failure()?.errorText}`); });
  page.on("pageerror", error => errors.push(error.message));
  // PDFs are deterministic and offline: no analytics or remote font dependency.
  await page.setRequestInterception(true);
  page.on("request", request => {
    const url = request.url();
    if (url.startsWith(`${origin}/`) || /^(data|blob):/.test(url)) request.continue();
    else request.abort();
  });
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.emulateMediaType("print");
  await page.goto(`${origin}/ko/overview`, { waitUntil: "networkidle0", timeout: 60000 });
  try {
    await page.waitForSelector("#profile-company", { timeout: 15000 });
  } catch {
    throw new Error(`Profile did not render at ${page.url()}: ${errors.join("; ")} ${await page.title()}`);
  }
  const result = await page.evaluate(async () => {
    const slides = [...document.querySelectorAll(".profile-slide")];
    const images = [...document.querySelectorAll(".profile img")];
    images.forEach(image => { image.loading = "eager"; });
    await Promise.all(images.map(image => image.decode()));
    await document.fonts.ready;
    const fonts = [...document.fonts].filter(font => font.family.includes("Pretendard") && font.status === "loaded");
    if (!fonts.length) throw new Error("Pretendard did not load.");
    // PDF links must remain useful outside this build's temporary local server.
    document.querySelectorAll('.profile a[href^="/"]').forEach(link => {
      link.href = `https://www.synthya.ai${link.getAttribute("href")}`;
    });
    const overflow = slides.flatMap(slide => {
      const bounds = slide.getBoundingClientRect();
      return [...slide.querySelectorAll("h1,h2,h3,p,li,figure,footer")].filter(element => {
        const box = element.getBoundingClientRect();
        return box.width && box.height && (box.bottom > bounds.bottom - 10 || box.right > bounds.right || box.left < bounds.left);
      }).map(element => `${slide.id}: ${element.textContent.slice(0,60)}`);
    });
    return { chapters: slides.length, overflow, loadedFontFaces: fonts.length };
  });
  if (errors.length) throw new Error(errors.join("\n"));
  if (result.chapters !== 12 || result.overflow.length) throw new Error(`Invalid PDF layout: ${JSON.stringify(result)}`);
  await mkdir(resolve(output, ".."), { recursive: true });
  const bytes = await page.pdf({ path: pending, width: "1440px", height: "900px", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, tagged: true });
  const pdf = await PDFDocument.load(bytes);
  if (pdf.getPageCount() !== result.chapters || pdf.getPages().some(p => Math.abs(p.getWidth() - 1080) > 1 || Math.abs(p.getHeight() - 675) > 1)) {
    throw new Error(`Expected twelve landscape pages, got ${pdf.getPageCount()} pages. Check print CSS.`);
  }
  await rename(pending, output);
  console.log(`Company profile PDF: ${output} (${result.chapters} chapters; ${result.loadedFontFaces} local font faces)`);
} finally {
  await browser?.close();
  await server?.close();
  await rm(pending, { force: true });
}
