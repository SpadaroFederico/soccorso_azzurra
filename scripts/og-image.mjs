/**
 * Genera public/og.jpg (1200×630) fotografando la hero della home ferma (reduced motion).
 * Serve la build in anteprima su QA_BASE (npm run build && npm run preview), poi:  node scripts/og-image.mjs
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import { BASE } from './qa-pages.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
const page = await ctx.newPage();
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
// immagine social più pulita: niente header, niente indice; la hero occupa esattamente 630 px
await page.addStyleTag({
  content: `.site-header{display:none!important}
  #hero > .wrap{min-height:630px!important}
  #hero > .wrap > div:first-child{padding-top:3.25rem!important;padding-bottom:2.5rem!important}
  #hero > .wrap > div:last-child{display:none!important}
  #hero .t-hero{font-size:4.1rem!important}
  #hero .t-lead{display:none!important}`,
});
await page.waitForTimeout(400);
const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
const out = path.resolve('public/og.jpg');
await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(out);
console.log('og.jpg scritta in', out);
