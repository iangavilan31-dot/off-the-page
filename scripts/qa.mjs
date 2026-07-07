// Real-click QA on a visible page (Playwright real input events, never dispatchEvent).
import { chromium } from 'playwright';

const results = [];
const ok = (name, pass, note = '') => { results.push({ name, pass, note }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${note ? ' — ' + note : ''}`); };

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const consoleErrors = [];
const failedRequests = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400) failedRequests.push(`${r.status()} ${r.url()}`); });

await page.goto('http://localhost:5128', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

// 1. hero visible
ok('hero headline visible', await page.locator('#hero .headline').isVisible());

// 2. native scroll works (wheel)
const y0 = await page.evaluate(() => window.scrollY);
await page.mouse.wheel(0, 900);
await page.waitForTimeout(700);
const y1 = await page.evaluate(() => window.scrollY);
ok('native wheel scroll moves page', y1 > y0, `scrollY ${y0} -> ${y1}`);

// 3. bach needle: real click starts audio, ring progresses, second click stops
await page.evaluate(() => document.getElementById('bach').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(2800);
const bachBtn = page.locator('#bach .needle');
await bachBtn.click();
await page.waitForTimeout(1600);
ok('needle click -> playing state', await bachBtn.evaluate((el) => el.classList.contains('playing')));
const off1 = await bachBtn.evaluate((el) => parseFloat(el.querySelector('circle').style.strokeDashoffset || 63));
await page.waitForTimeout(1500);
const off2 = await bachBtn.evaluate((el) => parseFloat(el.querySelector('circle').style.strokeDashoffset || 63));
ok('progress ring advances (audio actually playing)', off2 < off1, `${off1.toFixed(1)} -> ${off2.toFixed(1)}`);
await bachBtn.click();
await page.waitForTimeout(300);
ok('second click stops', !(await bachBtn.evaluate((el) => el.classList.contains('playing'))));

// 4. one-at-a-time: start bach, then start record's first needle
await bachBtn.click();
await page.waitForTimeout(400);
await page.evaluate(() => document.getElementById('record').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(2500);
const recBtn = page.locator('#record .needle').first();
await recBtn.click();
await page.waitForTimeout(600);
const bachStill = await bachBtn.evaluate((el) => el.classList.contains('playing'));
const recPlays = await recBtn.evaluate((el) => el.classList.contains('playing'));
ok('only one clip at a time', !bachStill && recPlays, `bach=${bachStill} record=${recPlays}`);
await recBtn.click();

// 5. postcard flip (real click) + unflip
await page.evaluate(() => document.getElementById('beethoven').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(2600);
const pc = page.locator('#beethoven .postcard');
await pc.locator('.postcard-inner').click();
await page.waitForTimeout(800);
ok('postcard flips', await pc.evaluate((el) => el.classList.contains('flipped')));
ok('postcard back text readable', await pc.locator('.pc-back h3').isVisible());
await pc.locator('.postcard-inner').click();
await page.waitForTimeout(800);
ok('postcard unflips', !(await pc.evaluate((el) => el.classList.contains('flipped'))));

// 6. silent sections have no needle, have stamp (scroll there first so reveals fire)
await page.evaluate(() => document.getElementById('bolden').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(3200);
ok('bolden has NO audio button', (await page.locator('#bolden .needle').count()) === 0);
ok('bolden has the stamp', await page.locator('#bolden .stamp').first().isVisible());
ok('bebop has copyright stamp', (await page.locator('#bebop .stamp b').textContent()).includes('2046'));

// 7. audio leaving viewport stops playback
await page.evaluate(() => document.getElementById('bach').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(600);
await bachBtn.click();
await page.waitForTimeout(500);
await page.evaluate(() => document.getElementById('coltrane').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(900);
ok('clip stops when its section leaves view', !(await bachBtn.evaluate((el) => el.classList.contains('playing'))));

// 8. scroll to bottom: credits reachable, finale animated in
await page.evaluate(() => document.getElementById('credits').scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(800);
ok('credits present', await page.locator('.credits h2').isVisible());

// 9. walk every section so lazy images load, then check none are broken
for (const id of await page.$$eval('.panel', (els) => els.map((e) => e.id))) {
  await page.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), id);
  await page.waitForTimeout(350);
}
await page.waitForTimeout(1200);
const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
ok('no broken images', broken.length === 0, broken.join(', '));

// 10. console + network
ok('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
ok('no failed requests', failedRequests.length === 0, failedRequests.slice(0, 3).join(' | '));

await browser.close();
const fails = results.filter((r) => !r.pass);
console.log(`\n${results.length - fails.length}/${results.length} passed`);
process.exit(fails.length ? 1 : 0);
