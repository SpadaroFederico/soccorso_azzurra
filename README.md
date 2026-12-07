# Soccorso Azzurra

Sito vetrina di **Soccorso Azzurra**, ambulanza privata con sede a Grottaglie (TA). Copre dimissioni, ricoveri, trasferimenti tra ospedali, trasporti in Italia e all'estero, dialisi, eventi e assistenza alla persona in tutta la provincia di Taranto, 24 ore su 24.

Il sito è multipagina e pre-renderizzato, in italiano. Va su un dominio Aruba con hosting Cloudflare Pages: vedi `PUBBLICAZIONE.md`.

Design: file Figma "Untitled" (nodo 1:2, home mobile), vedi CLAUDE.md.

## Avvio

```bash
npm install
npm run dev                                   # http://localhost:5173/
npm run build                                 # build di produzione in dist/ (dominio https://soccorsoazzurra.it)
npm run preview                               # http://127.0.0.1:4173/ (serve la build)
```

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | dev server Vite |
| `npm run build` | typecheck (`tsc -b`) + build client + build SSR + pre-render di ogni pagina, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `_headers`, per https://soccorsoazzurra.it alla radice (`SITE_URL` lo sovrascrive solo per prove) |
| `npm run preview` | serve la build su 127.0.0.1:4173 (serve agli script di QA) |
| `npm run lint` | ESLint |
| `npm run images` | rigenera le foto ottimizzate (WebP + AVIF da `/photos`), i ritagli del logo, le icone e il font display sottoinsiemato |
| `npm run palette` | estrae la palette da `logo.jpg`, per ruolo |
| `npm run qa` | screenshot di tutte le pagine a 5 viewport + controlli funzionali (con l'anteprima attiva) |
| `npm run qa:shots` | solo screenshot (viewport e `--page=/percorso` come argomenti) |
| `npm run qa:checks` | menu mobile, reduced motion, tastiera, a11y, `tel:`, WhatsApp, meta e JSON-LD su tutte le pagine |
| `npm run qa:section -- "#dove-operiamo" 390 1440` | screenshot di una sola sezione, per iterare |
| `npm run qa:seo` | controllo SEO della build come la legge Google (senza server): canonical, sitemap, link interni, JSON-LD, robots, 404, favicon |
| `npm run qa:lighthouse` | Lighthouse mobile sulle pagine indicizzabili |
| `npm run og` | rigenera `public/og.jpg` fotografando la hero (con l'anteprima attiva) |

## Pubblicazione

Il sito è su **https://soccorsoazzurra.it**: dominio Aruba, DNS e hosting su Cloudflare Pages collegato a questo repository.

| Impostazione Cloudflare Pages | Valore |
| --- | --- |
| Repository e ramo di produzione | `SpadaroFederico/soccorso_azzurra`, `main` |
| Comando di build | `npm run build` |
| Cartella di output | `dist` |
| Node | 22 (da `.node-version`) |
| Variabili d'ambiente | nessuna |

Ogni push su `main` pubblica il sito. `functions/_middleware.js` porta `www`, `http` e `soccorso-azzurra.pages.dev` sul dominio e mette `noindex` solo sulle anteprime dei deploy. La build scrive anche `_headers` (sicurezza e cache), `_routes.json`, `robots.txt`, `sitemap.xml` e `llms.txt`. Impostazioni da accendere e spegnere, controlli e passi per Google e Bing: `PUBBLICAZIONE.md`.

Il repository è pubblico: `.env`, `.qa-vietati.txt` (nomi che non vanno sul sito) e gli screenshot `qa/` restano solo in locale.

## Dove guardare

| File | Contenuto |
| --- | --- |
| `CLAUDE.md` | decisioni permanenti: nome, brand, palette, motion, regole sui dati, SEO tecnica e sicurezza |
| `PUBBLICAZIONE.md` | messa online su https://soccorsoazzurra.it (Aruba + Cloudflare Pages), Search Console, Bing, profilo Google |
| `PLAN.md` | piano, "Cosa prendo da Nausicaa", palette con contrasti, struttura e coreografia |
| `RESEARCH.md` | cosa è stato verificato (ospedali, concorrenti), con fonti e date, e cosa è stato lasciato fuori |
| `SEO.md` | parola chiave principale e varianti di ogni pagina |
| `DA-COMPLETARE.md` | cosa serve dal cliente prima di pubblicare |
| `src/data/` | tutti i contenuti |
| `src/sections/` | le sezioni della home |
| `src/pages/` | le pagine |
