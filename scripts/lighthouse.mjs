// Lighthouse mobile su tutte le pagine indicizzabili (build in anteprima su QA_BASE). Uso: node scripts/lighthouse.mjs
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

import { BASE, PAGES as ALL } from './qa-pages.mjs';
// pagine indicizzabili (privacy e cookie sono bozze in noindex)
const PAGES = process.env.PAGES ? process.env.PAGES.split(',') : ALL.filter((p) => !['/privacy', '/cookie'].includes(p));
mkdirSync('qa', { recursive: true });

const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
const summary = [];
let fail = false;
for (const p of PAGES) {
  const { lhr } = await lighthouse(BASE + p, { port: chrome.port, output: 'json', logLevel: 'error', formFactor: 'mobile' });
  const s = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  const m = lhr.audits;
  const row = { page: p, ...s, LCP: m['largest-contentful-paint'].displayValue, TBT: m['total-blocking-time'].displayValue, CLS: m['cumulative-layout-shift'].displayValue };
  summary.push(row);
  const core = ['performance', 'accessibility', 'best-practices', 'seo'];
  if (core.some((k) => s[k] < 95)) {
    fail = true;
    for (const [, cat] of Object.entries(lhr.categories)) {
      if (!core.includes(cat.id) || cat.score >= 0.95) continue;
      const bad = cat.auditRefs.filter((r) => r.weight > 0 && lhr.audits[r.id].score !== null && lhr.audits[r.id].score < 0.9).map((r) => `${r.id} (${lhr.audits[r.id].displayValue ?? lhr.audits[r.id].score})`);
      console.log(`  ${p} · ${cat.id}: ${bad.join(', ')}`);
    }
  }
}
await chrome.kill();
console.table(summary);
writeFileSync('qa/lighthouse-summary.json', JSON.stringify(summary, null, 2));
process.exit(fail ? 1 : 0);
