/**
 * Dopo il lancio sul dominio vero: trasforma la copia su GitHub Pages in pagine di reindirizzamento,
 * così Google non vede due siti uguali e passa tutto al dominio nuovo (meta refresh immediato + canonical,
 * che Google tratta come un reindirizzamento permanente). Una pagina per ogni URL della build.
 *
 *   npm run build && node scripts/gh-pages-redirect.mjs
 *
 * Scrive redirect-gh-pages/: il suo contenuto va al posto di quello del ramo gh-pages (PUBBLICAZIONE.md, passo 8).
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://soccorsoazzurra.it').replace(/\/$/, '');

const out = resolve('redirect-gh-pages');
rmSync(out, { recursive: true, force: true });
mkdirSync(out);

const page = (to) => `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Soccorso Azzurra</title>
    <link rel="canonical" href="${to}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body>
    <p>Il sito di Soccorso Azzurra è su <a href="${to}">${to}</a>.</p>
  </body>
</html>
`;

const files = readdirSync(resolve('dist')).filter((f) => f.endsWith('.html') && f !== '404.html');
for (const f of files) {
  const path = f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`;
  writeFileSync(resolve(out, f), page(SITE_URL + path));
}
// gli indirizzi che non esistono vanno alla home del dominio nuovo
writeFileSync(resolve(out, '404.html'), page(`${SITE_URL}/`));
writeFileSync(resolve(out, '.nojekyll'), '');
writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`✓ ${files.length + 1} pagine di reindirizzamento verso ${SITE_URL} in redirect-gh-pages/`);
