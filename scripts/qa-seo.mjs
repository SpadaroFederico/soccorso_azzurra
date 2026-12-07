/**
 * Controllo SEO della build, come la legge Google (Search Console): niente server, solo i file di dist/.
 *
 *   npm run build && npm run qa:seo
 *
 * Per ogni pagina: canonical uguale all'URL finale, og:url uguale al canonical, og:image esistente, robots coerente
 * con la sitemap, link interni verso URL finali (niente .html, niente slash finale, niente pagine inesistenti),
 * immagini esistenti, JSON-LD valido e tutto sul dominio giusto. Poi sitemap, robots.txt, llms.txt, 404, favicon,
 * _headers e _routes.json. Esce con errore se qualcosa non va.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE = (process.env.SITE_URL || 'https://soccorsoazzurra.it').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const dist = resolve('dist');
const errors = [];
const ok = [];
const check = (cond, msg) => (cond ? ok.push(msg) : errors.push(msg));
const read = (f) => readFileSync(resolve(dist, f), 'utf8');
const exists = (p) => existsSync(resolve(dist, p.replace(/^\//, '')));

const attr = (html, re) => (html.match(re) || [])[1];
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'");

// pagine: file .html → URL finale (Cloudflare Pages serve /pagina per pagina.html)
const files = readdirSync(dist).filter((f) => f.endsWith('.html') && f !== '404.html');
const pathOf = (f) => (f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`);
const pages = new Set(files.map(pathOf));

const sitemap = read('sitemap.xml');
const sitemapUrls = all(sitemap, /<loc>([^<]+)<\/loc>/g);
check(new Set(sitemapUrls).size === sitemapUrls.length, 'sitemap: nessun URL ripetuto');

const titles = new Map();
const descriptions = new Map();

for (const f of files) {
  const html = read(f);
  const path = pathOf(f);
  const url = SITE + (path === '/' ? '/' : path);
  const tag = path.padEnd(36);

  const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]+)"/) || '';
  const noindex = /noindex/.test(robots);
  const title = decode(attr(html, /<title>([^<]*)<\/title>/) || '');
  const desc = decode(attr(html, /<meta name="description" content="([^"]*)"/) || '');

  check(canonical === url, `${tag} canonical = URL finale (${canonical})`);
  check(attr(html, /<meta property="og:url" content="([^"]+)"/) === url, `${tag} og:url = canonical`);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]+)"/) || '';
  check(ogImage.startsWith(SITE + '/') && exists(ogImage.slice(SITE.length)), `${tag} og:image sul dominio ed esistente (${ogImage})`);
  check(/<html lang="it"/.test(html), `${tag} lang="it"`);
  check((html.match(/<h1[\s>]/g) || []).length === 1, `${tag} un solo h1`);
  check(title.length > 0 && title.length <= 60, `${tag} title 1-60 caratteri (${title.length})`);
  check(desc.length >= 70 && desc.length <= 155, `${tag} description 70-155 caratteri (${desc.length})`);
  if (titles.has(title)) errors.push(`${tag} title uguale a ${titles.get(title)}`);
  if (descriptions.has(desc)) errors.push(`${tag} description uguale a ${descriptions.get(desc)}`);
  titles.set(title, path);
  descriptions.set(desc, path);

  // indicizzabile ⇔ in sitemap
  const inSitemap = sitemapUrls.includes(url);
  // noindex ammesso solo sulla cookie policy (scelta del 7/12/2026); ogni altro noindex è un errore
  check(!noindex || path === '/cookie', `${tag} ${noindex ? 'noindex voluto (cookie policy)' : 'indicizzabile'}`);
  check(noindex ? !inSitemap : inSitemap, `${tag} ${noindex ? 'noindex e fuori dalla sitemap' : 'indicizzabile e nella sitemap'}`);

  // link interni: devono puntare a URL finali, senza redirect
  for (const raw of all(html, /<a [^>]*href="([^"]+)"/g).map(decode)) {
    if (/^(https?:)?\/\//.test(raw)) {
      const u = new URL(raw, SITE);
      if (u.host === HOST || u.host === `www.${HOST}`) errors.push(`${tag} link assoluto al proprio sito: ${raw} (usare un percorso)`);
      if (u.protocol === 'http:') errors.push(`${tag} link non https: ${raw}`);
      continue;
    }
    if (!raw.startsWith('/')) continue;
    const [p, hash] = raw.split('#');
    const target = (p || path).split('?')[0];
    if (target.endsWith('.html') || (target !== '/' && target.endsWith('/'))) errors.push(`${tag} link con redirect: ${raw}`);
    else if (!pages.has(target) && !exists(target)) errors.push(`${tag} link a pagina inesistente: ${raw}`);
    else if (hash && pages.has(target)) {
      const dest = read(target === '/' ? 'index.html' : `${target.slice(1)}.html`);
      if (!dest.includes(`id="${hash}"`)) errors.push(`${tag} anchor inesistente: ${raw}`);
    }
  }

  // immagini e risorse locali
  for (const src of [...all(html, /<img [^>]*src="([^"]+)"/g), ...all(html, /<link [^>]*href="(\/[^"]+)"/g)]) {
    if (src.startsWith('/') && !src.startsWith('//') && !exists(src.split('?')[0])) errors.push(`${tag} risorsa mancante: ${src}`);
  }
  for (const img of all(html, /(<img [^>]*>)/g)) if (!/ alt="/.test(img)) errors.push(`${tag} immagine senza alt: ${img.slice(0, 80)}`);

  // JSON-LD
  for (const block of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(block);
    } catch (e) {
      errors.push(`${tag} JSON-LD non valido: ${e.message}`);
      continue;
    }
    const walk = (v, key) => {
      if (typeof v === 'string') {
        if (/^https?:\/\//.test(v) && v.includes(HOST) && !v.startsWith(SITE)) errors.push(`${tag} JSON-LD con URL fuori dominio: ${v}`);
        if (/\[DA |dominio-da-fornire|github\.io/.test(v)) errors.push(`${tag} JSON-LD con segnaposto: ${key}=${v}`);
      } else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
    };
    walk(data);
    ok.push(`${tag} JSON-LD valido`);
  }

  check(!/github\.io|soccorso_azzurra|dominio-da-fornire|\[DA FORNIRE/.test(html), `${tag} nessun vecchio indirizzo o segnaposto`);
}

// sitemap: solo pagine esistenti, sul dominio
for (const u of sitemapUrls) {
  const p = u.slice(SITE.length) || '/';
  check(u.startsWith(SITE + '/') && pages.has(p), `sitemap: ${u} esiste`);
}

// robots.txt: solo direttive standard, niente blocchi, sitemap giusta
const robots = read('robots.txt');
const bad = robots
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#') && !/^(User-agent|Allow|Disallow|Sitemap):/i.test(l));
check(bad.length === 0, `robots.txt: solo direttive standard ${bad.join(' | ')}`);
check(!/^Disallow:\s*\/\s*$/im.test(robots), 'robots.txt: nessun Disallow: /');
check(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt: riga Sitemap sul dominio');

// 404
const notFound = read('404.html');
check(/noindex/.test(notFound) && !/rel="canonical"/.test(notFound), '404.html: noindex e senza canonical');

// favicon per i risultati di Google: quadrata, multipla di 48 px
const icons = all(read('index.html'), /<link rel="icon"[^>]*sizes="(\d+)x\1"/g).map(Number);
check(icons.some((n) => n % 48 === 0), `favicon multipla di 48 px dichiarata (${icons.join(', ')})`);

// llms.txt: solo URL della sitemap
const llms = read('llms.txt');
for (const u of all(llms, /\((https:\/\/[^)]+)\)/g)) check(sitemapUrls.includes(u), `llms.txt: ${u} nella sitemap`);

// _headers: niente noindex globale; _routes.json valido
const headers = read('_headers');
check(!/X-Robots-Tag/i.test(headers), '_headers: nessun X-Robots-Tag sul dominio');
if (exists('_routes.json')) {
  const r = JSON.parse(read('_routes.json'));
  check(r.version === 1 && r.include.length + r.exclude.length <= 100, '_routes.json valido');
}

for (const m of ok) console.log('OK   ' + m);
for (const m of errors) console.log('FAIL ' + m);
console.log(errors.length ? `\n${errors.length} problemi` : `\nSEO: tutti i ${ok.length} controlli passati`);
process.exit(errors.length ? 1 : 0);
