// Visible-page capture (hidden preview tabs freeze rAF — known gotcha).
// Usage: node scripts/shoot.mjs [sectionId ...]   (default: all panels + credits)
// Reuses the running :5128 dev server. Saves to docs/shots/.
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const ids = process.argv.slice(2);
mkdirSync('docs/shots', { recursive: true });

// Ian watches captures on his vertical monitor (DISPLAY2, origin -1080,-578).
const browser = await chromium.launch({ headless: false, args: ['--window-position=-1080,-578'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5128', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

const targets = ids.length
  ? ids
  : await page.$$eval('.panel', (els) => els.map((e) => e.id)).then((a) => [...a, 'credits']);

for (const id of targets) {
  await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ behavior: 'instant', block: 'start' }), id);
  await page.waitForTimeout(4200); // let the section timeline land
  await page.screenshot({ path: `docs/shots/${id}.png` });
  console.log('shot', id);
}

// mobile pass on three key sections
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);
for (const id of ['hero', 'beethoven', 'finale']) {
  await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ behavior: 'instant', block: 'start' }), id);
  await page.waitForTimeout(3800);
  await page.screenshot({ path: `docs/shots/m-${id}.png` });
  console.log('shot m-', id);
}

await browser.close();
console.log('done');
