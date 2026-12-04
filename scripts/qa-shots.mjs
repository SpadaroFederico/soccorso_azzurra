/**
 * Screenshot full-page di ogni pagina a 1440, 1280, 1024, 768 e 390 px, più la prima schermata.
 * Segnala overflow orizzontale, immagini rotte, richieste fallite ed errori in console.
 * Serve la build in anteprima:  npm run build && npm run preview   poi   node scripts/qa-shots.mjs [390 1440 ...] [--page=/foto]
 */
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { BASE, PAGES, VIEWPORTS, scrollThrough, slug } from './qa-pages.mjs';

const OUT = path.resolve('qa');
fs.mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2);
const pageArg = args.find((a) => a.startsWith('--page='))?.slice(7);
const only = args.filter((a) => /^\d+$/.test(a));
const vps = VIEWPORTS.filter((v) => !only.length || only.includes(v.name));
const pages = pageArg ? pageArg.split(',') : PAGES;

const browser = await chromium.launch();
let problems = 0;
for (const p of pages) {
  for (const vp of vps) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, locale: 'it-IT', hasTouch: vp.width < 768, isMobile: vp.width < 768 });
    const page = await ctx.newPage();
    const errors = [];
    const failed = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1300);
    const name = `${slug(p)}-${vp.name}`;
    await page.screenshot({ path: path.join(OUT, `${name}-hero.png`) });
    await scrollThrough(page, vp.height * 0.7);
    const m = await page.evaluate(() => {
      const cw = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > cw + 1 && getComputedStyle(el).position !== 'fixed')
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`);
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
      return { overflow: document.documentElement.scrollWidth - cw, wide, broken };
    });
    await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: true });
    const flags = [
      m.overflow > 0 && `OVERFLOW ${m.overflow}px (${m.wide.join(', ')})`,
      m.broken.length && `IMMAGINI ROTTE ${m.broken.join(', ')}`,
      failed.length && `RICHIESTE FALLITE ${failed.join(', ')}`,
      errors.length && `CONSOLE ${errors.join(' | ')}`,
    ].filter(Boolean);
    if (flags.length) problems++;
    console.log(`${name.padEnd(46)} ${flags.join('  ') || 'ok'}`);
    await ctx.close();
  }
}
await browser.close();
console.log(problems ? `\n${problems} screenshot con problemi` : '\nScreenshot puliti');
process.exit(problems ? 1 : 0);
