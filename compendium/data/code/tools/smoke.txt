#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1, reducedMotion: 'reduce' }); // no falling petals in the screenshots
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })), sel); // works on SVG beads too
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(() => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden);
    if (hasPin) await shot('0-pin');
    if (hasPin) await step('create a PIN', async () => {
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
      }
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
    });
    await step('footer version', async () => {
      const v = await pg.evaluate(() => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent);
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- walk-through: start a year, then load sample history and visit each screen ---- */
    await step('start a new year', async () => {
      await tap('#newBtn');
      await pg.waitForTimeout(200);
      await pg.fill('#newIntent', 'For my family');
      await tap('#newGo');
      await pg.waitForTimeout(400);
      if (!(await pg.evaluate(() => state.commitments.length === 1))) throw new Error('no devotion was started');
      await tap('.bead.today');
      await pg.waitForTimeout(400);
      if (!(await pg.evaluate(() => count(current()) === 1))) throw new Error('tapping today did not mark it prayed');
    });
    /* sample history (made up, not anyone's real prayers): a one-year devotion 120 days in with a few missed
       days, one made up and some reflections, and a twelve-year devotion just past its first year */
    await step('load sample history', async () => {
      await pg.evaluate(() => {
        const now = new Date(),
          day = (n, h) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n, h || 19, 12).toISOString();
        const one = { id: 's1', kind: 'one', intention: 'For my family, and for the souls in Purgatory', start: day(120, 8), createdAt: 2, prayed: {}, madeUp: {}, reflections: {}, completedAt: null };
        for (let i = 0; i < 120; i++) if (![17, 58, 59].includes(i)) one.prayed[i] = day(120 - i, i % 7 === 0 ? 6 : 20);
        one.prayed[58] = day(50); one.madeUp[58] = true;
        one.reflections[3] = { text: 'The good thief: it is never too late.', updatedAt: day(117) };
        one.reflections[96] = { text: '"I thirst." Stayed with me all day.', updatedAt: day(24) };
        const twelve = { id: 's2', kind: 'twelve', intention: 'For peace in our home', start: day(400, 7), createdAt: 1, prayed: {}, madeUp: {}, reflections: {}, completedAt: null };
        for (let i = 0; i < 400; i++) twelve.prayed[i] = day(400 - i, 7);
        const old = { id: 's3', kind: 'one', intention: 'For a friend who is ill', start: day(900, 8), createdAt: 0, prayed: {}, madeUp: {}, reflections: {}, completedAt: day(536) };
        for (let i = 0; i < 365; i++) old.prayed[i] = day(900 - i);
        localStorage.setItem(LS_KEY, JSON.stringify({ commitments: [old, twelve, one], current: { one: 's1', twelve: 's2' }, defaultKind: 'one',
          journal: [{ id: 'j1', text: 'For our parish', createdAt: Date.now() }, { id: 'j2', text: 'For a new job', createdAt: Date.now() - 864e5 }], flags: { latin: true, shroud: true }, updatedAt: 0 }));
      });
      await pg.reload();
      await pg.waitForTimeout(300);
      for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
      await pg.waitForTimeout(800);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('the PIN did not unlock');
      await shot('2-achievements-earned');
      if (await pg.evaluate(() => !$('achNewOverlay').hidden)) await tap('#achNewDone');
      await pg.waitForTimeout(400);
    });
    await shot('3-home-history', true);
    await step('a prayed day', async () => {
      await tap('.bead.done');
      await pg.waitForTimeout(250);
      if (await pg.evaluate(() => $('dayOverlay').hidden)) throw new Error('the day did not open');
      await shot('4-day');
      await tap('#dayKeep');
    });
    await step("today's prayers", async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(250);
      await tap('#prayBody details[data-step="0"] > summary');
      for (let k = 0; k < 4; k++) {
        await tap('#prayBody .np-nav [data-nav="1"]');
        await pg.waitForTimeout(550);
      }
      const c = await pg.evaluate(() => JSON.stringify(bdCounts()));
      if (c !== '{"0":3,"1":1}') throw new Error('counts after 4 steps were ' + c);
      await shot('5-prayers');
      await tap('#langBtn');
      await pg.waitForTimeout(200);
      await shot('6-latin');
      await tap('#langBtn');
      await tap('#prayClose');
      await tap('#prayBtn');
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => document.querySelector('#prayBody details[data-step="1"]').open))) throw new Error('did not resume at the Second Prayer');
      await tap('#prayClose');
    });
    await step('the Shroud', async () => {
      await tap('#shroudBtn');
      await pg.waitForTimeout(300);
      await shot('7-shroud');
      await tap('#shroudClose');
    });
    await step('achievements', async () => {
      await tap('#achOpen');
      await pg.waitForTimeout(250);
      await shot('8-achievements');
      await tap('#achClose');
    });
    await step('twelve years', async () => {
      await tap('#kindSeg [data-kind="twelve"]');
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => kind === 'twelve' && current().id === 's2'))) throw new Error('did not switch to the twelve-year devotion');
      await shot('9-twelve', true);
      await tap('#kindSeg [data-kind="one"]');
    });
    await step('journal', async () => {
      await tap('#journalBtn');
      await pg.waitForTimeout(200);
      await shot('10-journal');
      await tap('#journalClose');
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
