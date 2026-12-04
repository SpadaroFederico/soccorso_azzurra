// Elenco delle pagine del sito, letto da src/data/seo.ts (unica fonte), per gli script di QA.
import { readFileSync } from 'node:fs';

export const BASE = (process.env.QA_BASE || 'http://127.0.0.1:4173').replace(/\/$/, '');

export const PAGES = [...readFileSync('src/data/seo.ts', 'utf8').matchAll(/path: '([^']+)'/g)].map((m) => m[1]);

export const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1024', width: 1024, height: 768 },
  { name: '768', width: 768, height: 1024 },
  { name: '390', width: 390, height: 844 },
];

export const slug = (path) => (path === '/' ? 'home' : path.slice(1).replace(/\//g, '-'));

/** scorre la pagina per far scattare reveal e immagini lazy */
export async function scrollThrough(page, step) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += step) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}
