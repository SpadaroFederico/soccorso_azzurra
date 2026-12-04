/**
 * Screenshot di una sola sezione a tutte le viewport (o a quelle indicate), per iterare.
 *   node scripts/qa-section.mjs <selettore> [--page=/percorso] [390 1440 ...]
 *   es. node scripts/qa-section.mjs "#dove-operiamo" 390 1440
 *       node scripts/qa-section.mjs viewport --page=/foto
 */
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { BASE, VIEWPORTS, scrollThrough, slug } from './qa-pages.mjs';

const OUT = path.resolve('qa/sections');
fs.mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2);
const p = args.find((a) => a.startsWith('--page='))?.slice(7) ?? '/';
const only = args.filter((a) => /^\d+$/.test(a));
const selector = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a)) ?? 'viewport';

const browser = await chromium.launch();
for (const vp of VIEWPORTS.filter((v) => !only.length || only.includes(v.name))) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, locale: 'it-IT' });
  const page = await ctx.newPage();
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const name = `${slug(p)}-${selector.replace(/[^a-z0-9]/gi, '') || 'sel'}-${vp.name}.png`;
  if (selector === 'viewport') {
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(OUT, name) });
  } else {
    await scrollThrough(page, vp.height * 0.7);
    const el = page.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1600);
    await el.screenshot({ path: path.join(OUT, name) });
  }
  console.log('salvato', path.join('qa/sections', name));
  await ctx.close();
}
await browser.close();
