# Pubblicazione: https://soccorsoazzurra.it

Guida aggiornata il 4/12/2026. Dominio registrato su Aruba, DNS e hosting su Cloudflare Pages, collegato al repository GitHub `SpadaroFederico/soccorso_azzurra` (ramo `main`).

## Cosa è già pronto nel repository

Non c'è niente da configurare a mano per la SEO.

| Cosa | Dove | Effetto |
| --- | --- | --- |
| Dominio unico `https://soccorsoazzurra.it` | `SITE.defaultUrl`, `scripts/prerender.mjs` | canonical, Open Graph, JSON-LD, sitemap, robots.txt, llms.txt e manifest |
| `www` e `http` portati sul dominio | `functions/_middleware.js` | 301 su `https://soccorsoazzurra.it`, stesso percorso: nessuna Redirect Rule da creare |
| Indirizzo tecnico `soccorso-azzurra.pages.dev` | `functions/_middleware.js` | 301 sul dominio, come `www`; solo le anteprime dei deploy (`<id>.soccorso-azzurra.pages.dev`) hanno `X-Robots-Tag: noindex` |
| URL puliti | Cloudflare Pages | `/pagina.html` e `/pagina/` portano a `/pagina` (308), come nei canonical |
| Pagina 404 vera | `dist/404.html` | stato 404 e `noindex`: niente «soft 404» |
| Intestazioni di sicurezza e cache | `dist/_headers` | CSP, HSTS, nosniff, `frame-ancestors 'none'`, cache lunga per `/assets` |
| Middleware solo sulle pagine | `dist/_routes.json` | immagini, font e script serviti direttamente |
| Sitemap e robots | `dist/sitemap.xml`, `dist/robots.txt` | 10 pagine, privacy compresa; solo la cookie policy e la 404 sono in `noindex`; robots aperto a Google e ai bot delle IA, con la riga `Sitemap` |
| Favicon per i risultati di Google | `favicon.ico` (48 px), `icon-192.png` | quadrata, multipla di 48 px come chiede Google |
| Vecchia anteprima su GitHub Pages | ramo `gh-pages` | ogni pagina rimanda subito alla stessa pagina su `soccorsoazzurra.it` (canonical + refresh) |

Il controllo prima di ogni pubblicazione è `npm run build && npm run qa:seo`. Legge la build come Google e verifica:
- canonical e og:url uguali all'URL finale;
- sitemap e `noindex` coerenti;
- link interni senza redirect né pagine mancanti;
- JSON-LD valido e sul dominio giusto;
- robots.txt con sole direttive standard;
- 404 e favicon.

Il 4/12/2026 passavano tutti i 136 controlli.

## Messa online (una volta sola)

1. **Cloudflare → Add a domain** → `soccorsoazzurra.it`, piano Free. Nel pannello Aruba (Gestione DNS e nameserver) mettere i due nameserver che indica Cloudflare, poi aspettare lo stato **Active**.
   - Se il pacchetto Aruba ha una casella email da tenere, prima di cambiare i nameserver annotare i record MX e ricrearli su Cloudflare. L'email del sito è Gmail e non dipende dal dominio.
2. **Workers e Pages → Create → Pages → Connect to Git** → `SpadaroFederico/soccorso_azzurra`. Impostazioni:
   - production branch `main`;
   - framework preset *None*;
   - build command `npm run build`;
   - output `dist`;
   - nessuna variabile d'ambiente (Node 22 arriva da `.node-version`).
3. **Custom domains** del progetto → aggiungere `soccorsoazzurra.it` e `www.soccorsoazzurra.it`. Il passaggio da `www` al dominio lo fa il middleware.
4. **Quattro interruttori Cloudflare**, perché altrimenti nascondono il sito alle IA o ne riscrivono le pagine:
   - **AI Crawl Control**: «Block AI bots» spento e robots.txt gestito da Cloudflare spento. Cloudflare lo chiede anche alla creazione del dominio: rispondere di non bloccare.
   - **Email Address Obfuscation**: spento (Scrape Shield).
   - **Rocket Loader**: spento (Speed → Optimization).
   - **Bot Fight Mode**: spento (Security → Bots).

## Search Console (l'unico passo dopo il lancio)

1. https://search.google.com/search-console → **Aggiungi proprietà** → tipo **Dominio** → `soccorsoazzurra.it`. Search Console riconosce Cloudflare e aggiunge da solo il record TXT di verifica (basta autorizzare).
2. **Sitemap** → inviare `sitemap.xml`. Google la trova anche da solo nel robots.txt, ma così la legge subito.
3. Facoltativo, accelera: **Controllo URL** → *Richiedi indicizzazione* per la home e le 5 pagine dei trasporti.

Cosa aspettarsi nel rapporto «Pagine», tutto normale e non da correggere:
- in «Esclusa tramite tag noindex» deve esserci solo `/cookie` (voluto). Se compare un'altra pagina, è un controllo vecchio (prima del 7/12/2026): *Controllo URL* → *Testa URL live* deve dire «L'URL può essere indicizzato», poi *Richiedi indicizzazione*. Va controllato su `https://soccorsoazzurra.it/...`, non su `pages.dev` o `github.io`;
- `soccorso-azzurra.pages.dev` non è una proprietà da aggiungere: rimanda al dominio;
- «Scansionata, ma attualmente non indicizzata» non è un errore tecnico: Google ha letto la pagina e deciderà più avanti. Su un sito nuovo succede per settimane; si accelera con *Richiedi indicizzazione* e con i link dal Profilo dell'attività su Google;
- eventuali indirizzi `www` o `http` in «Pagina con reindirizzamento»: è il redirect verso il dominio;
- `spadarofederico.github.io` non è una proprietà da aggiungere: rimanda da solo al dominio.

## Consigliato, fuori dal sito

1. **Bing Webmaster Tools** → importare il sito da Search Console. ChatGPT Search, Copilot e DuckDuckGo usano l'indice di Bing.
2. **Profilo dell'attività su Google** (la scheda con le recensioni):
   - sito web `https://soccorsoazzurra.it`;
   - categoria «Servizio di ambulanza»;
   - aperto 24 ore;
   - servizi con gli stessi nomi del sito.
3. **Stessi dati ovunque**: «Soccorso Azzurra», 388 862 7261, Grottaglie, `https://soccorsoazzurra.it`. Vale per Bing Places, Apple Business Connect, PagineGialle e la bio di Facebook e Instagram. **Reteimprese** mostra un numero vecchio (345 346 4781) da correggere.

## Aggiornamenti

```bash
npm run build && npm run qa:seo      # controllo SEO della build
npm run preview                      # anteprima su http://127.0.0.1:4173, poi npm run qa:checks
git push origin main                 # Cloudflare Pages ripubblica da solo
```

Il repository è pubblico: non vanno mai aggiunti `.env`, `.qa-vietati.txt` (i nomi che non devono comparire sul sito) né gli screenshot `qa/`. Sono già in `.gitignore`.
