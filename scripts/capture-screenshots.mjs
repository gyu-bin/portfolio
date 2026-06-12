#!/usr/bin/env node
/**
 * 배포된 사이트 스크린샷 캡처 → public/share/screenshots/
 * 사용: npm run screenshot:site
 */
import { mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "../public/share/screenshots");

const BASE =
  process.env.SITE_URL?.replace(/\/$/, "") ??
  "https://portfolio-eta-lake-60.vercel.app";

const SHOTS = [
  { name: "01-hub-hero", path: "/", viewport: { width: 1280, height: 800 } },
  {
    name: "02-styles",
    path: "/#styles",
    viewport: { width: 1280, height: 900 },
    scroll: "#styles",
  },
  {
    name: "03-ai-demo",
    path: "/style/intelligent",
    viewport: { width: 1280, height: 900 },
    scroll: "#ai-demo",
  },
  {
    name: "04-mobile-hub",
    path: "/",
    viewport: { width: 390, height: 844 },
    fullPage: true,
  },
];

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();

  for (const shot of SHOTS) {
    const page = await browser.newPage({
      viewport: shot.viewport,
      deviceScaleFactor: 2,
    });
    const url = `${BASE}${shot.path}`;
    console.log(`Capturing ${url} …`);
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(1500);

    if (shot.scroll) {
      await page.locator(shot.scroll).scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
    }

    const out = join(OUT_DIR, `${shot.name}.png`);
    await page.screenshot({
      path: out,
      fullPage: shot.fullPage ?? false,
      type: "png",
    });
    console.log(`  → public/share/screenshots/${shot.name}.png`);
    await page.close();
  }

  await browser.close();
  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
