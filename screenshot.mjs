import puppeteer from 'puppeteer';
import { mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] ? `-${process.argv[3]}` : '';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = join(root, 'temporary screenshots');
await mkdir(outDir, { recursive: true });

let next = 1;
try {
  const files = await readdir(outDir);
  const nums = files
    .map((f) => /^screenshot-(\d+)/.exec(f))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  if (nums.length) next = Math.max(...nums) + 1;
} catch {}

const outPath = join(outDir, `screenshot-${next}${label}.png`);

const executablePath =
  'C:\\Users\\Nestinka\\.cache\\puppeteer\\chrome\\win64-148.0.7778.167\\chrome-win64\\chrome.exe';

const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });

// Scroll through the page so IntersectionObserver reveal animations trigger
await page.evaluate(async () => {
  const step = window.innerHeight * 0.6;
  for (let y = 0; y <= document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 130));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 250));
});

await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();

console.log(`Saved ${outPath}`);
