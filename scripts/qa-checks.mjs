/**
 * Controlli funzionali su TUTTE le pagine (build pre-renderizzata in anteprima su QA_BASE):
 *  1. selettore dei servizi: click e frecce cambiano il pannello, tutti i pannelli pre-renderizzati
 *  2. ?figma=1 ignorato (la modalità per html.to.design non esiste più)
 *  3. reduced motion: tutto visibile, punto "attivi" fermo
 *  4. tastiera: primo Tab = skip link visibile, porta a #main
 *  5. per ogni pagina: un solo h1, heading senza salti, alt, nomi accessibili, lang, landmark, anchor esistenti,
 *     niente overflow a 390 px, nessun errore in console
 *  6. link: tutti i tel: sono tel:+393888627261 (tranne tel:112 della barra emergenze), tutti i wa.me hanno numero e messaggio
 *  7. meta: title ≤ 60 e description ≤ 155 presenti e unici, canonical, Open Graph, robots
 *  8. JSON-LD valido: MedicalBusiness "Soccorso Azzurra" con telefono e 24/7; BreadcrumbList sulle interne; FAQPage dove c'è una FAQ
 *  9. contenuti vietati: i nomi delle persone (file locale .qa-vietati.txt, escluso da git) e "→" nel testo visibile 
 *
 *   node scripts/qa-checks.mjs
 */
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { BASE, PAGES } from './qa-pages.mjs';

const OUT = path.resolve('qa');
// nomi che non devono comparire sul sito: uno per riga in .qa-vietati.txt (locale, mai nel repository pubblico)
const VIETATI = fs.existsSync('.qa-vietati.txt')
  ? fs.readFileSync('.qa-vietati.txt', 'utf8').split(/\r?\n/).map((r) => r.trim()).filter(Boolean)
  : [];
if (!VIETATI.length) console.warn('⚠ .qa-vietati.txt assente: il controllo dei nomi vietati non gira');
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`);
  if (!ok) failures++;
};

// ---------- 1. selettore dei servizi (home) ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  check(await page.isVisible('#pannello-dimissioni'), 'servizi: pannello Dimissioni visibile all’avvio');
  check((await page.locator('[role="tabpanel"]').count()) === 9, 'servizi: tutti i 9 pannelli nell’HTML (SEO)');
  await page.click('#tab-ricoveri');
  await page.waitForTimeout(300);
  check((await page.getAttribute('#tab-ricoveri', 'aria-selected')) === 'true', 'servizi: click su Ricoveri -> aria-selected');
  check(await page.isVisible('#pannello-ricoveri'), 'servizi: pannello Ricoveri visibile');
  check(!(await page.isVisible('#pannello-dimissioni')), 'servizi: pannello Dimissioni nascosto');
  await page.focus('#tab-ricoveri');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(200);
  check(await page.evaluate(() => document.activeElement?.id === 'tab-trasferimenti'), 'servizi: freccia destra porta a Trasferimenti');
  check(await page.isVisible('#pannello-trasferimenti'), 'servizi: pannello Trasferimenti visibile');
  await page.click('#tab-ausili');
  await page.waitForTimeout(300);
  check(await page.isVisible('#pannello-ausili'), 'servizi: pillola Ausili apre il suo pannello');
  await page.screenshot({ path: path.join(OUT, 'servizi-390-ausili.png') });
  await ctx.close();
}

// ---------- 2. niente modalità Figma (tolta il 22/11/2026): ?figma=1 non cambia la pagina ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/?figma=1', { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => ({ figma: document.documentElement.dataset.figma, hydrated: Boolean(window.__hydrated) }));
  check(r.figma === undefined && r.hydrated, `?figma=1 ignorato: pagina idratata normalmente (data-figma ${r.figma})`);
  await ctx.close();
}

// ---------- 3. reduced motion ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => ({
    invisible: [...document.querySelectorAll('main *')].filter((el) => getComputedStyle(el).opacity === '0' && getComputedStyle(el).display !== 'none').length,
    dot: getComputedStyle(document.querySelector('.live-dot'), '::after').animationName,
    reveal: document.documentElement.classList.contains('js-reveal'),
  }));
  check(r.invisible === 0 && !r.reveal, `reduced motion: tutto visibile senza scroll (${r.invisible} nascosti)`);
  check(r.dot === 'none', `reduced motion: punto "attivi" fermo (${r.dot})`);
  await ctx.close();
}

// ---------- 4. tastiera ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => ({
    text: document.activeElement?.textContent?.trim(),
    visible: getComputedStyle(document.activeElement).opacity === '1' && document.activeElement.getBoundingClientRect().top >= 0,
  }));
  check(first.text === 'Vai al contenuto' && first.visible, `tastiera: primo Tab = skip link visibile (${first.text})`);
  await page.screenshot({ path: path.join(OUT, 'focus-skip-link.png'), clip: { x: 0, y: 0, width: 640, height: 140 } });
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  check((await page.evaluate(() => location.hash)) === '#main', 'tastiera: lo skip link porta a #main');
  await ctx.close();
}

// ---------- 5–9. ogni pagina ----------
const metas = [];
for (const p of PAGES) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const r = await page.evaluate((vietati) => {
    const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => Number(h.tagName[1]));
    let jumps = 0;
    for (let i = 1; i < headings.length; i++) if (headings[i] - headings[i - 1] > 1) jumps++;
    const name = (el) => (el.textContent || '').trim() || el.getAttribute('aria-label') || el.querySelector('img[alt]:not([alt=""])');
    const text = document.body.innerText;
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent);
    return {
      h1: document.querySelectorAll('h1').length,
      jumps,
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      unnamed: [...document.querySelectorAll('a, button')].filter((el) => !name(el)).map((el) => el.outerHTML.slice(0, 60)),
      lang: document.documentElement.lang,
      landmarks: ['header', 'nav', 'main', 'footer'].every((t) => document.querySelector(t)),
      anchors: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.querySelector(h)),
      crossAnchors: [...new Set([...document.querySelectorAll('a[href*="/#"], a[href^="/"][href*="#"]')].map((a) => a.getAttribute('href')))],
      tel: [...document.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href')),
      wa: [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => a.getAttribute('href')),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? '',
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
      og: ['og:title', 'og:description', 'og:image', 'og:url'].every((k) => document.querySelector(`meta[property="${k}"]`)),
      robots: document.querySelector('meta[name="robots"]')?.content ?? '',
      ld,
      forbidden: [...vietati, '→'].filter((w) => text.includes(w)),
      hasFaq: !!document.querySelector('details'),
    };
  }, VIETATI);
  const tag = p.padEnd(34);
  check(r.h1 === 1, `${tag} un solo h1 (${r.h1})`);
  check(r.jumps === 0, `${tag} heading senza salti (${r.jumps})`);
  check(r.noAlt === 0, `${tag} alt su tutte le immagini`);
  check(r.unnamed.length === 0, `${tag} link e bottoni con nome accessibile ${r.unnamed.join(' ')}`);
  check(r.lang === 'it' && r.landmarks, `${tag} lang="it" e landmark header/nav/main/footer`);
  check(r.anchors.length === 0, `${tag} anchor interni esistenti ${r.anchors.join(', ')}`);
  check(r.overflow <= 0, `${tag} nessun overflow orizzontale a 390 (${r.overflow}px)`);
  check(r.tel.includes('tel:+393888627261') && r.tel.every((t) => t === 'tel:+393888627261' || t === 'tel:112'), `${tag} ${r.tel.length} link tel: tutti a tel:+393888627261 (o tel:112 nella barra emergenze)`);
  check(
    r.wa.length > 0 && r.wa.every((w) => w.startsWith('https://wa.me/393888627261?text=') && decodeURIComponent(w.split('text=')[1]).length > 10),
    `${tag} ${r.wa.length} link WhatsApp con numero e messaggio`,
  );
  check(r.title.length > 0 && r.title.length <= 60 && r.description.length > 0 && r.description.length <= 155, `${tag} title (${r.title.length}) e description (${r.description.length}) nei limiti`);
  check(r.canonical.length > 0 && r.og && r.robots.length > 0, `${tag} canonical, Open Graph e robots presenti`);
  check(r.forbidden.length === 0, `${tag} nessun contenuto vietato ${r.forbidden.join(', ')}`);
  check(errors.length === 0, `${tag} nessun errore console ${errors.join(' | ')}`);
  let ld = null;
  try {
    ld = JSON.parse(r.ld[0]);
  } catch {
    /* json non valido */
  }
  const graph = ld?.['@graph'] ?? [];
  const biz = graph.find((n) => n['@type'] === 'MedicalBusiness');
  const types = graph.map((n) => n['@type']);
  check(
    r.ld.length === 1 && !!biz && biz.name === 'Soccorso Azzurra' && biz.telephone === '+39 388 862 7261' && biz.openingHoursSpecification?.dayOfWeek?.length === 7 && biz.address?.addressLocality === 'Grottaglie',
    `${tag} JSON-LD valido: MedicalBusiness Soccorso Azzurra, telefono, 24/7, Grottaglie`,
  );
  if (p !== '/') check(types.includes('BreadcrumbList'), `${tag} JSON-LD: BreadcrumbList`);
  if (r.hasFaq) check(types.includes('FAQPage'), `${tag} JSON-LD: FAQPage per la FAQ visibile`);
  metas.push({ p, title: r.title, description: r.description, cross: r.crossAnchors });
  await ctx.close();
}

// title e description unici
const dup = (k) => metas.filter((m, i) => metas.findIndex((x) => x[k] === m[k]) !== i).map((m) => m.p);
check(dup('title').length === 0, `title unici (${dup('title').join(', ') || 'ok'})`);
check(dup('description').length === 0, `description unici (${dup('description').join(', ') || 'ok'})`);

// anchor verso altre pagine (es. /#servizi, /lavora-con-noi)
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const all = [...new Set(metas.flatMap((m) => m.cross))];
  for (const href of all) {
    const [pathPart, hash] = href.split('#');
    await page.goto(BASE + (pathPart || '/'), { waitUntil: 'domcontentloaded' });
    check((await page.locator('#' + hash).count()) === 1, `anchor tra pagine: ${href}`);
  }
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} controlli falliti` : '\nTutti i controlli passati');
process.exit(failures ? 1 : 0);
