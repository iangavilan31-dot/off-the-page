// Layout sweep: (1) every panel must rest inside one viewport at 1440x900;
// (2) no two chrome pieces (needles, postcard tab, stamps, tickets, tags) may collide.
// Visible page (hidden tabs freeze rAF). Reuses the running :5128 server.
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: false, args: ['--window-position=-1080,-578'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5128', { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);

let fail = 0;

const overs = await page.evaluate(() =>
  [...document.querySelectorAll('.panel')]
    .map((p) => ({ id: p.id, over: Math.round(p.getBoundingClientRect().height - innerHeight) }))
    .filter((s) => s.over > 0)
);
if (overs.length) { fail++; console.log('FAIL  fold overflow:', JSON.stringify(overs)); }
else console.log('PASS  all panels rest inside one viewport');

// settle each section's timeline, then check chrome collisions in the resting frame
const ids = await page.$$eval('.panel', (els) => els.map((e) => e.id));
const collisions = [];
for (const id of ids) {
  await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ behavior: 'instant', block: 'start' }), id);
  await page.waitForTimeout(2800);
  const hits = await page.evaluate((i) => {
    const p = document.getElementById(i);
    const chrome = [...p.querySelectorAll('.needle, .postcard .pc-front, .stamp, .ticket, .tag, .scrap, .postmark, .stub')]
      .map((el) => ({ n: el.className.split(' ')[0] || el.tagName, r: el.getBoundingClientRect() }))
      .filter((c) => c.r.width > 0);
    const out = [];
    for (let a = 0; a < chrome.length; a++)
      for (let b = a + 1; b < chrome.length; b++) {
        // the finale's continuation tickets are a deliberately clipped stack
        if (chrome[a].n === 'stub' && chrome[b].n === 'stub') continue;
        const A = chrome[a].r, B = chrome[b].r;
        const x = Math.min(A.right, B.right) - Math.max(A.left, B.left);
        const y = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        if (x > 6 && y > 6) out.push(`${chrome[a].n} x ${chrome[b].n} (${Math.round(x)}x${Math.round(y)}px)`);
      }
    return out;
  }, id);
  if (hits.length) collisions.push({ id, hits });
}
if (collisions.length) { fail++; console.log('FAIL  chrome collisions:', JSON.stringify(collisions)); }
else console.log('PASS  no chrome collisions in any resting frame');

await browser.close();
process.exit(fail ? 1 : 0);
