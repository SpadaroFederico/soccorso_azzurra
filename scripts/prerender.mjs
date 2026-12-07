/**
 * Pre-render: ogni URL diventa un file HTML completo e indicizzabile; poi React idrata sul client.
 * Scrive dist/<rotta>.html, dist/404.html, sitemap.xml e robots.txt.
 * Blocca la build se un title supera 60 caratteri o una description 155, o se non sono unici.
 *
 *   SITE_URL=https://www.dominio.it node scripts/prerender.mjs   (lanciato da npm run build)
 *
 * Per Cloudflare scrive anche _headers (intestazioni di sicurezza e cache) e llms.txt. Vedi PUBBLICAZIONE.md.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// dominio: https://soccorsoazzurra.it (SITE.defaultUrl), sovrascrivibile con SITE_URL
const SITE_URL = (process.env.SITE_URL || 'https://soccorsoazzurra.it').replace(/\/$/, '');

const BASE = '/';
const dist = resolve('dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const { render, PAGES, PAGE_FILES, HOME_FAQS, SITE } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

// modulepreload del chunk della pagina (e dei chunk che importa) dal manifest di Vite
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'));
const chunkFiles = (key, acc = new Set()) => {
  const e = manifest[key];
  if (!e || acc.has(e.file)) return acc;
  acc.add(e.file);
  (e.imports || []).forEach((k) => chunkFiles(k, acc));
  return acc;
};
const entryFiles = chunkFiles('index.html');
const preloadFor = (key) =>
  key && PAGE_FILES[key]
    ? [...chunkFiles(PAGE_FILES[key])]
        .filter((file) => !entryFiles.has(file))
        .map((file) => `<link rel="modulepreload" crossorigin href="${BASE}${file}" />`)
        .join('\n    ')
    : '';

// preload dei due font usati sopra la piega
const fonts = readdirSync(resolve(dist, 'assets'))
  .filter((f) => /^(archivo-display|figtree)-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="${BASE}assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');
if (!fonts.includes('archivo') || !fonts.includes('figtree')) console.warn('⚠ preload dei font incompleto');

/**
 * Sicurezza. Content-Security-Policy e Referrer-Policy come meta in ogni pagina (valgono su qualsiasi hosting) e,
 * per Cloudflare, come vere intestazioni HTTP in _headers, insieme a quelle che un meta non può dare
 * (frame-ancestors: il sito non si può incorporare in altre pagine; HSTS; nosniff; COOP).
 * Script solo dal sito più lo script inline del template, ammesso per hash; niente eval, plugin o invii di moduli.
 * Gli stili inline servono (attributi style di React e motion); immagini data: per le icone del Figma importate inline.
 */
const inlineHashes = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
  (m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`,
);
const csp = [
  "default-src 'self'",
  `script-src 'self' ${inlineHashes.join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ');
const security = `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`;

const problems = [];
const seen = { title: new Map(), description: new Map() };
const write = (path, file, key) => {
  const { html, head } = render(path, SITE_URL);
  const out = template
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${security}`)
    .replace('<!--app-head-->', [fonts, preloadFor(key), head].filter(Boolean).join('\n    '))
    .replace('<div id="root">', `<div id="root" data-path="${path}">`)
    .replace('<!--app-html-->', html);
  writeFileSync(resolve(dist, file), out);
};

for (const p of PAGES) {
  if (p.title.length > 60) problems.push(`title > 60 (${p.title.length}): ${p.path}`);
  if (p.description.length > 155) problems.push(`description > 155 (${p.description.length}): ${p.path}`);
  for (const k of ['title', 'description']) {
    if (seen[k].has(p[k])) problems.push(`${k} duplicato: ${p.path} e ${seen[k].get(p[k])}`);
    seen[k].set(p[k], p.path);
  }
  write(p.path, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`, p.key);
  console.log(`✓ ${p.path.padEnd(36)} title ${String(p.title.length).padStart(2)}  desc ${p.description.length}`);
}
write('/404', '404.html');

const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p.path === '/' ? '/' : p.path}</loc></url>`)
  .join('\n');
writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
/**
 * robots.txt: tutto aperto, motori di ricerca e assistenti con IA compresi (obiettivo: farsi trovare e consigliare).
 * Solo direttive standard (User-agent, Allow, Sitemap): Search Console segnala quelle che non conosce (niente Content-Signal).
 * I bot con IA sono nominati uno per uno perché alcuni hosting li bloccano di default: qui il permesso è esplicito.
 * Su Cloudflare vanno spenti il robots.txt gestito e il blocco dei bot IA (PUBBLICAZIONE.md), che altrimenti lo cambiano.
 */
const AI_BOTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Meta-ExternalAgent',
  'MistralAI-User',
  'CCBot',
];
const NL = '\n';
writeFileSync(
  resolve(dist, 'robots.txt'),
  [
    '# Soccorso Azzurra: tutto il sito si può leggere, citare e indicizzare.',
    ...AI_BOTS.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join(NL),
);

// llms.txt (llmstxt.org): sintesi del sito per gli assistenti con IA, dalle stesse fonti delle pagine (title, description, FAQ)
const home = PAGES.find((p) => p.path === '/');
const pageLines = PAGES.filter((p) => !p.noindex && p.path !== '/' && !['privacy', 'cookie'].includes(p.key)).map(
  (p) => `- [${p.title.replace(/ \| Soccorso Azzurra$/, '')}](${SITE_URL}${p.path}): ${p.description}`,
);
writeFileSync(
  resolve(dist, 'llms.txt'),
  [
    `# ${SITE.name}`,
    '',
    `> ${home.description}`,
    '',
    `${SITE.name} è un servizio privato di ambulanza con sede a ${SITE.city} (${SITE.province}), in Puglia, attivo dal 2006, ${SITE.hours}. ` +
      'Fa dimissioni ospedaliere, ricoveri programmati, trasferimenti tra strutture sanitarie, trasporto dializzati, ' +
      'trasporti in ambulanza in tutta Italia e all’estero, assistenza sanitaria a manifestazioni ed eventi, accompagnamenti in auto, ' +
      'infermieri, OSS e badanti a domicilio e ausili in prestito. Lavora in provincia di Taranto (Taranto, Grottaglie, Martina Franca, ' +
      'Manduria), in tutta la Puglia, in Italia e all’estero.',
    '',
    `- Telefono e WhatsApp: ${SITE.phone.display} (${SITE.phone.intl})`,
    `- Email: ${SITE.email}`,
    `- Sede: ${SITE.city} (${SITE.province}), Puglia, Italia`,
    '- Si prenota per telefono o su WhatsApp. Non è un servizio di emergenza: per le emergenze sanitarie si chiama il 112.',
    '',
    '## Pagine',
    '',
    `- [Home](${SITE_URL}/): ${home.description}`,
    ...pageLines,
    '',
    '## Domande frequenti',
    '',
    ...HOME_FAQS.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ].join(NL),
);

// _headers (Cloudflare Pages e Workers static assets): intestazioni HTTP vere
writeFileSync(
  resolve(dist, '_headers'),
  [
    '/*',
    `  Content-Security-Policy: ${csp}; frame-ancestors 'none'`,
    '  Strict-Transport-Security: max-age=31536000',
    '  X-Content-Type-Options: nosniff',
    '  X-Frame-Options: DENY',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
    '  Cross-Origin-Opener-Policy: same-origin',
    '',
    `${BASE}assets/*`,
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
    `${BASE}img/*`,
    '  Cache-Control: public, max-age=2592000',
    '',
  ].join(NL),
);

// _routes.json: il middleware (functions/_middleware.js: www → dominio, noindex su pages.dev) gira solo su pagine
// e file di testo; immagini, font, script e icone vanno serviti direttamente, senza consumare richieste delle Functions
const staticRoot = readdirSync(dist).filter((f) => /\.(png|jpe?g|webp|avif|svg|ico|webmanifest)$/.test(f));
writeFileSync(
  resolve(dist, '_routes.json'),
  JSON.stringify({ version: 1, include: ['/*'], exclude: [`${BASE}assets/*`, `${BASE}img/*`, ...staticRoot.map((f) => BASE + f)] }, null, 2) + '\n',
);

if (existsSync('dist-ssr')) rmSync('dist-ssr', { recursive: true, force: true });
if (problems.length) {
  console.error('\nSEO:\n' + problems.map((w) => '  ✗ ' + w).join('\n'));
  process.exit(1);
}
console.log(`\nPre-render completato per ${SITE_URL}`);
