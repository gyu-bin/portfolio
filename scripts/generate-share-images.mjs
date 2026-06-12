#!/usr/bin/env node
/**
 * OG·SNS 썸네일 PNG 생성
 * 사용: npm run build && npm run start -- -p 3001 (다른 터미널) && npm run generate:share
 * 또는: SITE_URL=https://your-domain.vercel.app npm run generate:share
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "../public/share");

const VARIANTS = [
  { variant: "landscape", file: "og-landscape.png" },
  { variant: "square", file: "threads-square.png" },
  { variant: "portrait", file: "threads-portrait.png" },
];

const BASE =
  process.env.SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3001";

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const { variant, file } of VARIANTS) {
    const url = `${BASE}/api/og?variant=${variant}`;
    console.log(`Fetching ${url} …`);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`${variant} failed: ${res.status} ${res.statusText}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    const out = join(OUT_DIR, file);
    await writeFile(out, buf);
    console.log(`  → public/share/${file} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  console.log("\nDone. SNS 업로드용: public/share/");
}

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
