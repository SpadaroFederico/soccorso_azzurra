# Pubblicazione: https://soccorsoazzurra.it

Guida per mettere online Soccorso Azzurra (aggiornata il 4/12/2026). Il dominio è registrato su Aruba, mentre DNS e hosting sono su Cloudflare Pages, collegato al repository GitHub `SpadaroFederico/soccorso_azzurra` (ramo `main`). Obiettivo: farsi trovare su Google e farsi consigliare dagli assistenti con IA (ChatGPT, Gemini, Perplexity, Claude, Copilot).

Ogni build (`npm run build`) scrive in `dist/`, tutto per `https://soccorsoazzurra.it` alla radice:
- le pagine pre-renderizzate e `404.html`;
- `_headers`, con le intestazioni di sicurezza e la cache;
- `robots.txt`, aperto a Google e ai bot delle IA;
- `sitemap.xml`;
- `llms.txt`, la scheda del sito per le IA.

## 1. Aruba: nameserver verso Cloudflare

1. Nel pannello Aruba: **Gestione DNS e nameserver** → nameserver personalizzati → i due nameserver che dà Cloudflare (passo 2). Il cambio richiede da pochi minuti a 24 ore.
2. Se il pacchetto Aruba ha una casella email da tenere, prima del cambio annotare i record MX e ricrearli su Cloudflare. L'email del sito è Gmail e non dipende dal dominio.

## 2. Cloudflare: dominio

Account Cloudflare, piano **Free** → **Add a domain** → `soccorsoazzurra.it` → importare i record DNS → impostare su Aruba i nameserver indicati → aspettare lo stato **Active**.

## 3. Cloudflare Pages collegato a GitHub

Workers e Pages → **Create** → **Pages** → **Connect to Git** → repository `SpadaroFederico/soccorso_azzurra`:

| Impostazione | Valore |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variabili d'ambiente | nessuna (Node 22 arriva da `.node-version`; il dominio è nel codice) |

Ogni push su `main` ripubblica il sito. Gli altri rami creano anteprime su `*.soccorso-azzurra.pages.dev`, che Cloudflare esclude dai motori di ricerca.

## 4. Collegare il dominio

1. Progetto Pages → **Custom domains** → aggiungere `soccorsoazzurra.it` e `www.soccorsoazzurra.it` (con il DNS su Cloudflare i record si creano da soli).
2. **Rules → Redirect Rules** → modello «Redirect from WWW to root»: `www.soccorsoazzurra.it` → `https://soccorsoazzurra.it`, 301, mantenendo percorso e parametri.

## 5. Impostazioni Cloudflare

Da **accendere**:
- **SSL/TLS:** modalità **Full (strict)**.
- **Edge Certificates:** **Always Use HTTPS**, **TLS 1.3**, minimo **TLS 1.2**.
- **Crawler Hints** (Caching → Configuration): avvisa Bing e gli altri motori (IndexNow) quando il sito cambia.

Da **spegnere**, perché rompono la sicurezza o nascondono il sito alle IA:
- **AI Crawl Control** (o Security → Bots):
  - disattivare «Block AI bots» / «Block AI training bots»;
  - disattivare il **robots.txt gestito da Cloudflare**;
  - lasciare *Allow* a tutti i crawler e non attivare «Pay per crawl».

  Il nostro `robots.txt` dà già il permesso a ciascun bot.
- **Bot Fight Mode:** spento.
- **Email Address Obfuscation** (Scrape Shield): spento. Nasconderebbe l'email a Google e alle IA.
- **Rocket Loader:** spento. La Content-Security-Policy bloccherebbe i suoi script.
- **Web Analytics** con iniezione automatica: spento. Il suo script esterno è bloccato dalla policy; se servono statistiche va aggiunto alla policy.
- **HSTS** dal pannello: non serve, lo manda già `_headers` (1 anno, senza preload e senza sottodomini).

## 6. Controlli dopo il lancio

- `https://soccorsoazzurra.it/robots.txt`, `/sitemap.xml` e `/llms.txt` si aprono e contengono `soccorsoazzurra.it`.
- https://securityheaders.com su `soccorsoazzurra.it`: atteso A o A+.
- https://search.google.com/test/rich-results sulla home: MedicalBusiness, FAQ e breadcrumb validi.
- https://pagespeed.web.dev sulla home: 100 su tutto.
- `http://`, `www.` e un indirizzo inesistente: i primi due portano a `https://soccorsoazzurra.it` con un solo salto, il terzo mostra la pagina 404.

## 7. Vecchia anteprima su GitHub Pages

Appena il dominio funziona, la copia su `spadarofederico.github.io/soccorso_azzurra` diventa un rimando a `https://soccorsoazzurra.it`, così Google non vede due siti uguali:

```bash
npm run build
node scripts/gh-pages-redirect.mjs   # scrive redirect-gh-pages/ con i rimandi verso https://soccorsoazzurra.it
```

Il contenuto di `redirect-gh-pages/` va al posto di quello del ramo `gh-pages`. In alternativa si spegne GitHub Pages dalle impostazioni del repository, ma i rimandi conservano meglio quello che Google ha già visto.

## 8. Google e Bing (il giorno del lancio)

1. **Google Search Console**:
   - proprietà di tipo *Dominio* `soccorsoazzurra.it`, verifica con record TXT (Cloudflare la fa in un clic);
   - inviare `https://soccorsoazzurra.it/sitemap.xml`;
   - in «Controllo URL», *Richiedi indicizzazione* per la home e le 5 pagine dei trasporti.
2. **Bing Webmaster Tools**: importare il sito da Search Console e inviare la sitemap. Bing conta per le IA, perché ChatGPT Search, Copilot e DuckDuckGo usano il suo indice.

## 9. Fuori dal sito: quello che fa consigliare Soccorso Azzurra

Le IA e Google Maps consigliano le attività che trovano descritte allo stesso modo in più fonti. In ordine di importanza:

1. **Profilo dell'attività su Google** (la scheda con le recensioni):
   - sito web `https://soccorsoazzurra.it`;
   - categoria principale «Servizio di ambulanza»;
   - aperto 24 ore, con l'area servita;
   - servizi con gli stessi nomi del sito e foto dei mezzi;
   - rispondere a ogni recensione e chiedere una recensione dopo ogni trasporto.
2. **Stessi dati ovunque**: nome «Soccorso Azzurra», telefono 388 862 7261, Grottaglie, `https://soccorsoazzurra.it`. Vale per:
   - Bing Places (si importa da Google);
   - Apple Business Connect (Mappe e Siri);
   - PagineGialle;
   - la bio di Facebook e Instagram.
3. **Reteimprese** mostra un numero vecchio (345 346 4781): va corretto o fatto togliere.
4. Ogni menzione vera aiuta (giornali locali, Comune, associazioni, organizzatori di eventi), con nome e link al sito.

## Aggiornamenti

```bash
npm run build && npm run preview     # prova in locale su http://127.0.0.1:4173
npm run qa:checks                    # con l'anteprima attiva
git push origin main                 # Cloudflare Pages ripubblica da solo
```

Il repository è pubblico: non vanno mai aggiunti `.env`, `.qa-vietati.txt` (i nomi che non devono comparire sul sito) né gli screenshot `qa/`. Sono già in `.gitignore`.
