# Soccorso Azzurra — guida di progetto

Sito vetrina di **Soccorso Azzurra**, servizio di ambulanza privata con sede a **Grottaglie (TA)**, attivo **24/7** in tutta la provincia di Taranto, in Puglia, in tutta Italia e all'estero. Telefono **388 862 7261** (`tel:+393888627261`, `https://wa.me/393888627261`), email **paolotilli98@gmail.com** (`SITE.email`, dal cliente il 14/11/2026).

Il sito è in italiano, mobile-first, multipagina e pre-renderizzato per la SEO locale e per gli assistenti con IA. Pubblicazione: dominio Aruba, hosting Cloudflare Pages (`PUBBLICAZIONE.md`). La modalità Figma per html.to.design (`?figma=1`) è stata tolta il 22/11/2026: il design è ricreato e il sito non si può più incorporare in altre pagine. Obiettivo unico: far chiamare o scrivere su WhatsApp. Niente e-commerce, niente area riservata.

**Fonte del design: il file Figma "Untitled"**, nodo 1:2 (home mobile 390 px): https://www.figma.com/design/THzDywq40Bx6ZbIiq2Wu8R/Untitled?node-id=1-2. Layout, colori, tipografia e spaziature si leggono da lì (plugin Figma, `get_design_context`), non si indovinano. Il Figma ha solo il mobile: tablet e desktop sono derivati con gli stessi token. Su scelta del cliente (12/11/2026) il Figma prevale sulle regole estetiche precedenti; le regole non negoziabili qui sotto restano.

Riferimento di metodo: https://github.com/SpadaroFederico/Nausicaa (disciplina, pattern, QA).

## Regole non negoziabili

- Il nome è **sempre e solo "Soccorso Azzurra"**. Mai i nomi delle persone (titolari e familiari: sono in `.qa-vietati.txt`, file locale escluso da git, perché il repository è pubblico), mai riferimenti ad agenzie funebri o a partner. L'email paolotilli98@gmail.com si mostra così com'è (footer, blocco telefono delle pagine interne, candidatura, privacy), ma il nome della persona non si scrive. `qa-checks` lo verifica su ogni pagina.
- **Grottaglie non è Taranto.** La sede è a Grottaglie; Taranto è il capoluogo e una delle città servite. Mai "Soccorso Azzurra di Taranto".
- **Avvertenza 112.** È visibile:
  - nella barra deep in cima a ogni pagina ("Per le emergenze sanitarie chiama il 112. Siamo un servizio privato e non sostituiamo il 118.", con `tel:112`);
  - in fondo al footer;
  - nella pagina Ricoveri, in modo sobrio, e nei blocchi telefono delle pagine interne (`EmergencyNote`).

  Lo spiegano anche la FAQ "Siete un servizio di emergenza?" e la pagina Ricoveri.
- Mai la croce rossa, mai loghi ASL/118/Croce Rossa Italiana.
- **Logo:** mai ridisegnato. Il badge del Figma coincide con `public/img/logo-badge*` (ritagliato da `logo.jpg` con `scripts/logo-parts.mjs`): si usa il componente `Logo`. `logo.jpg` non si rinomina e non si tocca. Il nome "SOCCORSO AZZURRA" accanto al badge è testo del sito.
- **Dati non verificati non si pubblicano** (ragione sociale, P.IVA, indirizzo esatto, email, autorizzazioni, prezzi, recensioni, numeri).
  - Segnaposto `[DA FORNIRE]` solo dove la struttura lo impone (footer legale, JSON-LD, privacy), tutti elencati in `DA-COMPLETARE.md`.
  - Ogni dato pubblicato ha fonte e data in `RESEARCH.md`.
- **WCAG 2.2 AA prima del Figma:** dove un valore del Figma non passa il contrasto lo si corregge al minimo e lo si segna con `(AA)` nei token.

## Servizi (definizioni del cliente: `src/data/services.ts`, `care.ts`, `joinUs.ts`)

★ = priorità commerciale: le quattro voci "In ambulanza" del selettore "Scegli il tuo servizio", title, pagina dedicata.

- ★ **Dimissioni** (`/dimissioni-ospedaliere`): paziente dimesso che la famiglia non può riportare a casa. Lo prendiamo in reparto, in barella o in carrozzina.
- ★ **Ricoveri** (`/ricoveri-in-ospedale`): paziente che sta male e va portato in ospedale per il ricovero. Trasporto organizzato; per un'emergenza, il 112.
- ★ **Trasferimenti** (`/trasferimenti-tra-ospedali`): da un ospedale a un altro, o tra ospedale, clinica e RSA.
- ★ **Trasporti nazionali ed esteri** (`/trasporti-ambulanza-italia-estero`): trasferimenti verso altre regioni o all'estero.
- **Dialisi** (`/trasporto-dializzati`): presa a casa, centro dialisi e ritorno, ricorrente ("stesso orario, ogni settimana").
- **Manifestazioni ed eventi**, **Accompagnamenti in auto**, **Infermieri, OSS e badanti**: pillole del selettore e `/servizi-e-assistenza`.
- **Fornitura farmasanitari** (pillola del selettore e `/servizi-e-assistenza`, ex "Ausili", cliente 14/11/2026): ausili dati in prestito (stampelle, girelli e deambulatori, sedie a rotelle, letti ortopedici) e "Quando ci chiami, chiedici cosa è disponibile". Niente fornitori, partner, prezzi o condizioni.
- **Lavora con noi** (sezione in home + `/lavora-con-noi`): infermieri, OSS, badanti, liberi professionisti dell'assistenza, autisti e volontari (anche senza esperienza). Candidatura solo via WhatsApp o email (vedi Copy). **Compensi e condizioni economiche non si scrivono.**

**Igiene** (`#igiene`, riquadro a gradiente subito sotto "Scegli il tuo servizio", con due schede a icona grande; `src/sections/Hygiene.tsx`, testi in `src/data/guarantees.ts`): lenzuola monouso in TNT, nessuna lenzuola lavata e riusata, vano sanitario sanificato dopo ogni paziente; "chi sale è il primo a usare lenzuola e coperture, e anche l'ultimo". In fondo al riquadro il logo ufficiale **Golmar** (bianco, da golmar.com, `public/img/golmar-logo.webp`) e «Attrezzature, vani e ambienti trattati solo con prodotti Golmar» (cliente, 17/11/2026; lo screenshot della storia Instagram resta in `materiali/`, non si usa).

**Cosa ci serve sapere quando chiami** (`#prenotare`, dopo i servizi, `src/sections/CallInfo.tsx`): per prenotare non servono documenti; "Dicci se" serve l'ossigeno, l'ascensore è rotto o manca, il paziente ha difficoltà motorie, serve altro personale specifico a bordo (senza nominare figure: cliente, 14/11/2026); poi i dettagli del ritiro.

**Ospedali più vicini alla sede** ("Dove operiamo", `NEAR_HOSPITALS`, schede con città e nome dell'ospedale): Grottaglie (Presidio San Marco), Taranto (SS. Annunziata), Martina Franca (Valle d'Itria), Manduria (Marianna Giannuzzi), Francavilla Fontana (Dario Camberlingo) e Brindisi (Antonio Perrino), questi ultimi due aggiunti dal cliente il 17/11/2026; presentati come "gli ospedali più vicini alla sede", mai come confini del servizio né come ospedali "dove andiamo più spesso" (cliente, 14/11/2026). Ospedali verificati in RESEARCH.md §2 e `src/data/hospitals.ts`: si citano solo come luoghi serviti, mai come partner. Il nuovo **San Cataldo non è operativo** (apertura rinviata al 2028): non si pubblica.

**Territorio e prezzi (cliente, 13 e 14/11/2026):** la sede è a Grottaglie (TA) e il servizio va ovunque. Nei testi visibili si dice "in tutta la Puglia e in tutta Italia" (niente "provincia di Taranto", cliente 14/11/2026); l'estero resta tra i servizi. Mai frasi che facciano pensare che lavori solo in zona. SEO: "ambulanza privata Taranto" resta la parola chiave principale, con "ambulanza privata Grottaglie" e "trasporto in ambulanza in tutta Italia ed estero". JSON-LD: addressLocality Grottaglie, addressRegion TA, areaServed provincia di Taranto, Puglia, Italia, email e 24/7. **Il prezzo non si cita mai** (niente costo, preventivo, tariffe, rimborsi).

**«Struttura», non «ospedale», nei trasporti** (cliente, 17/11/2026): nei testi visibili di dimissioni, ricoveri, trasferimenti e Italia/estero si dice «struttura» («Dalla struttura a casa», «Da struttura a struttura», «tra strutture»). Restano con «ospedale» solo slug, title e meta description (parole chiave SEO), JSON-LD e la sezione degli ospedali più vicini.

**Accompagnamenti in auto:** «accompagnamenti privati in auto, con e senza sedia a rotelle». **Chi siamo, Con chi lavoriamo:** prima i privati e le famiglie (la prima fonte di clienti), poi strutture sanitarie ed eventi (cliente, 17/11/2026).

**Schede del selettore senza link "Tutto su…"** (cliente, 13/11/2026): le pagine dei servizi esistono ancora e sono nella sitemap, ma non sono collegate dalla navigazione.

## Stack

- **Base:** React 19 + TypeScript + Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`, config CSS-first in `src/index.css`).
- **Motion:** `motion` (`LazyMotion` + `domAnimation` asincrono, `MotionConfig reducedMotion="user"`), `inView` per i reveal. Niente GSAP, niente Lenis.
- **Base path:** `base: '/'` in `vite.config.ts`: il sito sta alla radice di https://soccorsoazzurra.it. Link interni con `withBase()` di `src/lib/url.ts` (basta cambiare `base` se un giorno servisse una sottocartella).
- **Pre-render statico:** `src/entry-server.tsx` + `scripts/prerender.mjs` generano un HTML completo per ogni URL, `404.html`, `sitemap.xml` e `robots.txt`; poi `hydrateRoot`. La build si blocca se un title supera 60 caratteri, una description 155, o se non sono unici.
- **Sicurezza:** `prerender.mjs` mette in ogni pagina una Content-Security-Policy come meta (script solo dal sito più lo script inline del template per hash sha256, calcolato a ogni build; stili inline ammessi; immagini `self` e `data:`; niente oggetti, `base-uri 'self'`, `form-action 'none'`, `upgrade-insecure-requests`) e la Referrer-Policy. Se si aggiunge uno script esterno o un iframe, va aggiunto alla policy. Per Cloudflare scrive anche `dist/_headers` con le stesse regole come vere intestazioni HTTP più `frame-ancestors 'none'` e `X-Frame-Options: DENY` (il sito non si incorpora in altre pagine), HSTS 1 anno, nosniff, COOP, Permissions-Policy e la cache (`/assets` immutabile). Link esterni con `target="_blank"` sempre con `rel="noopener"`. `npm audit`: 0 vulnerabilità (19/11/2026).
- **llms.txt** generato dal prerender: chi siamo, contatti, pagine (title e description) e FAQ della home, dalle stesse fonti del sito.
- **robots.txt** aperto a tutti, con i bot delle IA nominati uno per uno (Google-Extended, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot…). Su Cloudflare vanno spenti il blocco dei bot IA e il robots.txt gestito (`PUBBLICAZIONE.md`).
- **Dominio e pubblicazione:** **https://soccorsoazzurra.it** (Aruba, DNS e hosting su Cloudflare Pages). `SITE.defaultUrl` e `prerender.mjs` usano questo dominio (`SITE_URL` lo sovrascrive solo per prove). Cloudflare Pages è collegato al repository GitHub `SpadaroFederico/soccorso_azzurra`, ramo `main`: build `npm run build`, output `dist`, Node 22 (`.node-version`). Ogni push su `main` pubblica. Il repository è **pubblico**: niente `.env`, niente nomi delle persone, niente screenshot `qa/` (in `.gitignore`). `functions/_middleware.js` (Pages Function, solo su pagine e file di testo grazie a `dist/_routes.json` generato dal prerender) porta `www`, `http` e `soccorso-azzurra.pages.dev` su `https://soccorsoazzurra.it` con un 301 e mette `X-Robots-Tag: noindex` solo sulle anteprime dei deploy (`<id>.soccorso-azzurra.pages.dev`). **Nessuna pagina in `noindex` tranne la 404** (7/12/2026: privacy e cookie indicizzabili e nella sitemap, perché Search Console dava errore «noindex» richiedendo l'indicizzazione); `qa:seo` lo verifica. Il ramo `gh-pages` (vecchia anteprima) contiene solo rimandi al dominio (`scripts/gh-pages-redirect.mjs`, 4/12/2026). Favicon `favicon.ico` 48 px e `icon-192.png` (Google vuole multipli di 48). robots.txt solo con direttive standard. Controllo SEO della build: `npm run qa:seo` (`scripts/qa-seo.mjs`: canonical, sitemap, link interni senza redirect, JSON-LD, robots, 404, favicon).
- **JSON-LD:** `MedicalBusiness` con `sameAs` e `hasMap` verso la scheda Google, `contactPoint` 24/7, `areaServed` con provincia, Taranto, Grottaglie, Martina Franca, Manduria, Puglia e Italia.
- **Titoli su più righe** (`.line-mask`): tra una riga e l'altra c'è uno spazio nel markup, così Google legge parole separate.
- **Chunk per pagina** (`src/pages/registry.ts`), con `modulepreload` dal manifest di Vite.
- **Bundle:** JS iniziale **71 kB gzip** (requisito: < 90).
- **Comandi:** `npm run dev`, `build`, `preview`, `lint`, `images`, `qa`, `qa:section`, `qa:lighthouse`, `qa:seo`, `og` (tabella nel README).

## Design (dal Figma)

- **Linguaggio:** gradiente navy → blue → sky nella hero e nel footer, superfici bianche con bordo `line-ink` e raggio 32 px, bottoni e filtri a pillola, ombra morbida navy (`shadow-soft`) sulle superfici in primo piano, segnaposto foto a righe diagonali.
- **Asset Figma** in `src/assets/figma/` (`FIG`), usati intatti:
  - `<img>` (`FigImg`) quando il colore è fisso;
  - maschera CSS (`MaskIcon`, colore `currentColor`) quando cambia con lo stato (icone di schede e pillole).
  - Quelli sopra la piega (ECG, telefono, WhatsApp, avviso, onda) sono importati con `?inline`.
- **Foto:** `PhotoFrame` mostra la foto collegata in `src/data/photos.ts`, altrimenti il segnaposto a righe con didascalia ("Foto ambulanza"…). **Ogni foto compare una volta sola nel sito** (cliente, 15/11/2026). **La hero** è «Pronti a partire» (operatore in tuta accanto al mezzo, 960×480), quadrata con `position` 66% su mezzo, scritta e operatore; **niente foto d’archivio** (cliente, 15/11/2026): nel pannello dei servizi **solo icone**: tutti i 9 servizi mostrano `ServiceArt` (gradiente navy → blue, puntini, anelli, icona grande del servizio in un cerchio chiaro con punto ambra, 2:1); quelle della galleria sono tutte del cliente. **Cornice con il logo** (cliente, 15/11/2026): `PhotoFrame brand` mette un filo bianco interno e in basso a sinistra un'etichetta chiara con il solo badge (cliente, 18/11/2026: senza la scritta), solo nel carosello della home e solo sulle foto `own: true`. Non in /foto, nei servizi, nel visualizzatore né nella hero (che ha già il badge); mai sulle foto d’archivio.
- **Carta della copertura** (`TerritoryMap`, cliente 14/11/2026: niente tratte arancioni verso poche città): l'Italia per regioni con confini ISTAT veri in Web Mercator (`scripts/build-map.mjs` → `src/data/territory-map.ts`, una path per regione con la distanza dalla sede), la Puglia in evidenza, Grottaglie con il punto che pulsa. All'ingresso in vista le regioni si accendono dalla più vicina alla più lontana (`.map-cover`) e da Grottaglie partono onde circolari (`.map-wave`, solo con il movimento consentito). Etichette HTML: "Tutta Italia", "Puglia", "Grottaglie / La sede", "Anche all'estero". Attribuzione ISTAT/openpolis/OpenStreetMap obbligatoria nell'angolo in basso a destra (non toglierla).
- **Home** (`src/pages/Home.tsx`):

  | Sezione | Fondo | ID |
  | --- | --- | --- |
  | barra 112 | `deep` | |
  | header sticky | `paper`/85 con sfocatura | |
  | hero: "Attivi 24/7", "Ti portiamo dove serve. Con cura.", ECG, lead, Chiama/WhatsApp, foto + badge | gradiente, onda `paper` in fondo | `#hero` |
  | Chi siamo (testo del cliente: dal 2006, ODV iscritta al RUNTS) e, senza stacchi, il carosello che scorre (`GalleryMarquee`) con "Vai alle foto" in alto a sinistra | `paper` | `#chi-siamo` |
  | "Scegli il tuo servizio": 9 righe uguali in due gruppi (In ambulanza, Altri servizi), un pannello fisso a destra da 1024 | `paper` | `#servizi` |
  | Igiene: riquadro a gradiente navy → blue, frase del cliente, due schede a icona | `paper` | `#igiene` |
  | "Cosa ci serve sapere quando chiami" | `paper` | `#prenotare` |
  | "Dove operiamo": testo, città degli ospedali più vicini, carta della copertura | `deep`, onda `paper` in fondo | `#dove-operiamo` |
  | Recensioni Google: 5,0 e numero di recensioni, schede rettangolari larghe e basse che scorrono da sole (come il carosello delle foto, con Pausa) | `paper` | `#recensioni` |
  | "Lavora con noi": due colonne alte uguali, a sinistra titolo e i tre passaggi, a destra la scheda di candidatura | `paper` | `#lavora` |
  | FAQ, colonna da 768 px | `paper` | `#domande` |
  | footer | gradiente navy → blue | |

- **CTA Chiama/WhatsApp solo in header e hero** (e nei blocchi telefono delle pagine interne). Nelle sezioni: link testuali (`.link`).
- **Forme di fondo** (non nel Figma, richieste dal cliente il 12/11/2026): sulle sezioni chiare blocchi `mist` a raggi grandi e anelli come quello del logo, ancorati al contenuto (pannello dei servizi, blocco telefono delle pagine interne), l'onda `paper` in fondo a "Dove operiamo". Niente forme dietro il modulo di candidatura (tolta su richiesta). Sempre `aria-hidden`, `-z-10` dentro una sezione `isolate overflow-hidden`; il testo sopra resta AA.
- **Eyebrow** maiuscolo sopra i titoli di sezione (`.t-label`, Figtree Bold 12, tracking 3 px), come nel Figma.

## Design tokens (`src/index.css`, `@theme`)

| Token | HEX | Uso |
| --- | --- | --- |
| `navy` | `#1b3a76` | titoli, scheda attiva, bottone invio |
| `navy-letter` | `#132b5a` | testo garanzie, hover |
| `deep` | `#0b1c45` | barra 112, "Dove operiamo" |
| `blue` / `sky` | `#2863ab` / `#67addd` | gradiente (`--hero-gradient`, 160°: navy 0, blue 55%, sky 100%) |
| `azure` | `#3a84ca` | icone delle garanzie |
| `azure-text` | `#2b70b2` | (AA) eyebrow su chiaro; nel Figma `#3a84ca` (3.8:1) |
| `azure-dark` | `#519fdd` | eyebrow su scuro |
| `ice` | `#c1e3fc` | "Con cura." |
| `mist` | `#dbeefe` | chip delle icone, garanzie |
| `stripe` / `stripe-2` | `#d1e8fa` / `#e1f1fe` | segnaposto foto |
| `paper` | `#f5fbff` | fondo pagina, campi |
| `snow` / `frost` | `#f9fcff` / `#ecf3f8` | testo su scuro |
| `amber` = `call` | `#f1840b` | Chiama, punto "attivi", chip attivo, pin |
| `call-ink` | `#301000` | testo e icona su arancio |
| `wa` | `#1e8449` | (AA) WhatsApp; nel Figma `#259f56` (bianco 3.3:1) |
| `ink` / `muted` | `#0f244d` / `#526480` | testo forte, etichette / testo secondario |
| `line-ink` / `field` | `#d1e0ee` / `#c8daea` | bordi superfici / bordi campi |
| `placeholder` | `#5f6f8b` | (AA) nel Figma `rgba(15,36,77,.5)` |
| `error` | `#b3261e` | errori dei moduli (non nel Figma) |

- **Tipografia** (sottoinsiemi in `src/assets/fonts/`, `scripts/fonts.mjs`):
  - **Archivo** (display): Black 900 per i titoli (`h1–h4`, `.t-hero` 36 px mobile, `.t-h2` 30 px, `.t-h3` 24 px, tracking −2%), ExtraBold 800 per le schede, Bold 700 per le domande FAQ. Le larghezze dei testi del Figma corrispondono a `font-stretch` 115% (Black) e 110% (ExtraBold), misurate; il Bold resta al 100%.
  - **Figtree** (testo): Regular 16/24 e 18/28 (lead), SemiBold 14 etichette e pillole, Bold 16 bottoni.
- **Componenti CSS** in `@layer components`: `.t-hero .t-h2 .t-h3 .t-lead .t-label .t-num .t-phone`, `.btn` (pillola h 56) + `btn-call btn-wa btn-ink btn-outline btn-ghost`, `.link`, `.nav-link`, `.card`, `.photo-stripes`, `.field` (h 48, raggio 20), `.grid-lines` (pagine interne), `.live-dot`, `.line-mask`.
- **Layout:** `.wrap` (max 72rem = 1152 px, gutter 16 px mobile, 32 px da 1024), griglia a 12 colonne su desktop, `--header-h` 4.5rem.

## Motion

- Ease `--ease-out-expo`. Solo transform, opacity, clip.
- **Hero** in CSS, prima dell'idratazione (`enter(delay, from, className)` di `src/lib/motion.ts`): badge "Attivi ora", titolo riga per riga (`.line-mask`), CTA, foto. Lead ed ECG sono visibili da subito: sono l'LCP (0,8 s).
- **`Reveal`:** una volta per sezione, stato nascosto solo con `.js-reveal` su `<html>` (movimento consentito, non Figma), rete di sicurezza a 3,5 s.
- **Selettore servizi:** al cambio, dopo un'interazione, il pannello entra e la foto si assesta (`.needs[data-touched]`).
- **Con `prefers-reduced-motion`:** tutto statico e completo.

## Copy

Chi scrive è l'operatore di Soccorso Azzurra che risponde al telefono a una figlia preoccupata: "noi" e "tu", frasi brevi, parole di tutti i giorni, dettagli veri (reparto, orario della dimissione, piano, ascensore, ossigeno, barella, seduta di dialisi). Calmo, pratico, gentile. Riferimento: la skill `humanizer` (in `~/.claude/skills/humanizer`), con le regole italiane qui sotto, che dove sono più precise vincono.

**Strutture vietate** (basta una volta):
- "non è solo X, è Y", "non X, ma Y", "non solo... ma anche", "X, non Y", anche su due frasi. Si dice la cosa.
- Frasi di chiusura a effetto che ripetono o tirano la morale; frammenti in fila ("Nessuna attesa. Nessuno stress."); aforismi ("Ogni chilometro conta").
- Attacchi che preparano ("Ecco cosa devi sapere", "Scopri"), risposte a obiezioni che nessuno ha fatto ("Non è un caso se"), domande retoriche come titolo o apertura (le domande delle FAQ vanno bene).

**Ritmo e punteggiatura:** niente terne forzate né coppie di sinonimi; niente trattino lungo o medio come connettore (punto, virgola, due punti, parentesi); frasi di lunghezza diversa; niente "Inoltre,", "Pertanto,", "Tuttavia,", "Infine,", "Grazie a" a inizio frase; niente punti esclamativi, maiuscolo enfatico, due punti a suspense. Virgolette sempre « » (mai “ ”); l'apostrofo tipografico ’ resta.

**Parole da non usare:** fondamentale, cruciale, essenziale, garantire, assicurare, offrire (meglio: facciamo, portiamo, veniamo a prendere, c'è), eccellenza, all'avanguardia, altamente qualificato, professionalità e competenza, a 360 gradi, su misura, soluzioni, servizio completo, punto di riferimento, valore aggiunto, la tua salute è la nostra priorità, al tuo fianco, in buone mani, in totale sicurezza, senza pensieri, quando si tratta di, un vero e proprio, viaggio o percorso in senso figurato, rappresenta, si pone come, vanta, nominalizzazioni ("presa in carico", "effettuazione del trasporto"), "team" (si dice equipaggio, operatori, noi).

**Formattazione:** niente grassetto decorativo né elenchi con etichetta in grassetto; titoli con la sola iniziale maiuscola e senza punto finale; niente emoji, frecce o testo che parla del sito ("In questa sezione trovi"); niente residui da chat ("Non esitare a contattarci").

**Controllo finale:** rileggere ogni testo come la figlia che chiama alle 7 di sera perché il padre viene dimesso domani: ogni frase deve dirle qualcosa che non sapeva. Poi cercare i segnali con `grep -rnE "—|–|“|”|→|!|non solo|non è solo|fondamental|cruciale|essenziale|garant|assicur|eccellenza|a 360|su misura|soluzion|vasta gamma|punto di riferimento|passione|priorità|in un mondo|quando si tratta|che tu sia|un vero e proprio|Inoltre,|Pertanto,|Tuttavia,|In conclusione|Scopri|Ecco|team" src/ index.html public/` (contano solo i testi visibili, non i commenti; i nomi delle persone li controlla `qa-checks` con `.qa-vietati.txt`) e verificare che `grep -rnE "<form|onSubmit|supabase|fetch\(" src/` resti vuoto.

- **Ogni concetto una volta sola:** area servita in "Dove operiamo", igiene nel riquadro sotto i servizi, documenti e prenotazione in "Cosa ci serve sapere quando chiami", servizi nel selettore, storia nel Chi siamo. Le FAQ della home rispondono ad altro (emergenza, come prenotare, preavviso, accompagnatore, fuori regione).
- **No:** slogan vuoti, lorem ipsum, "→" nei link (`qa-checks` lo cerca).
- **CTA:** "Chiama 388 862 7261", "WhatsApp", "Candidati su WhatsApp", "Candidati via email", "Chiedi disponibilità".
- **Microcopy onesto.** Siamo un servizio privato su prenotazione; per un’emergenza si chiama il 112.
- **Recensioni, scorrimento a mano** (cliente, 17/11/2026): frecce precedente/successiva accanto a Pausa; frecce, swipe o rotellina orizzontale fermano il nastro dove si trova e lo rendono scorrevole a scatti (`data-manual` su `.marquee-wrap`), «Riprendi» lo fa ripartire.
- **Recensioni** (`src/data/reviews.ts`): solo testi veri della scheda Google, copiati così come sono, con stelle e senza nomi; dove nominano una persona dello staff il passaggio si taglia con […]. Il voto e il numero si aggiornano a mano con la data in RESEARCH.md. Non si inventano, non si riscrivono (sono le uniche eccezioni alle regole di scrittura).
- **Footer:** logo, una riga su chi siamo e il numero grande come link, contatti ("Telefono e WhatsApp" con il numero, email, sede), **servizi** (link alle 6 pagine dei servizi: per Google è il collegamento dalla home, 22/11/2026), pagine (Lavora con noi porta a `/lavora-con-noi`), poi copyright, privacy, cookie, «Realizzato da Semplivo» (link a https://semplivo.fspadaro.it, nuova scheda, cliente 19/11/2026) e l'avvertenza 112. I segnaposto `[DA FORNIRE]` non si mostrano: `known()` di `site.ts` li toglie da footer e JSON-LD finché il dato non arriva.
- **Email:** testo con link `mailto:` nel footer e nel blocco telefono delle pagine interne (`EmailLine` in `Contact.tsx`). I bottoni Chiama e WhatsApp restano solo in header e hero.
- **WhatsApp precompilato:** "Buongiorno, vorrei informazioni per un trasporto in ambulanza." Ogni servizio ha la sua variante.
- **Candidatura senza modulo** (cliente, 14/11/2026): `ApplicationCta` in `src/components/Forms.tsx`. Si sceglie la figura (Infermiere, OSS, Soccorritore, Badante, Autista, Volontario, Altro: radio a pillola come il selettore), poi la guida "Cosa scriverci" (nome, zona, giorni e orari, esperienza; CV allegato o su WhatsApp), i bottoni "Candidati su WhatsApp" e "Candidati via email" (`mailto:` con oggetto e testo per quella figura, `applicationText` in `joinUs.ts`), "Copia l'indirizzo email" con conferma animata (l'indirizzo non è scritto in chiaro nella scheda; compare solo se la copia non riesce). Nessun `<form>`, nessun backend, nessun dato salvato, nessun cookie.

## Responsive

- **Navigazione** (`Header`): da 1280 px nav completa (Chi siamo, Servizi, Foto, Dove operiamo, Lavora con noi). Sotto i 1280 px, bottone del menu (tre linee che diventano una X): il pannello scende dall'header con le voci in sequenza (anche Domande frequenti), Chiama/WhatsApp in fondo (l'avvertenza 112 è già nella barra in cima); pagina sotto bloccata e `inert`, Esc chiude.
- **Foto** (`src/components/Gallery.tsx`, dati in `src/data/gallery.ts`): carosello che scorre da solo in home (si ferma con mouse, focus e bottone Pausa; fermo e scorrevole a mano con movimento ridotto), griglia (`/foto`), visualizzatore `<dialog>` a schermo intero con swipe, frecce, tastiera e striscia delle miniature. Tutte foto del cliente: 8 nel carosello (le due ambulanze a Grottaglie, frontale, mezzo aperto in piazza, vano, in sosta di giorno, concerto, Koblenz, Catanzaro); tre (frontale, in sosta, Catanzaro, 17/11/2026) il cliente le ha ridimensionate con l'IA. Quella notturna di Grottaglie con «SOCCORSO PUBBLICO» sul mezzo è in `materiali/` in attesa della versione rifatta. Niente didascalie visibili sotto le foto (cliente, 17/11/2026): `caption` resta solo per i lettori di schermo, descrittiva e neutra. Foto orizzontali 960×480, mostrate intere (cliente, 15/11/2026: niente ritagli): le schede del carosello hanno altezza fissa e larghezza dalla foto, /foto è a colonne, il pannello dei servizi prende le proporzioni della foto (`PhotoFrame natural`). Unico taglio: il concerto senza l'etichetta Instagram in alto. In `materiali/` restano il logo storico del 2006 e una foto di evento a Taranto coperta di scritte Instagram, non usati. Chi siamo non ha una pagina sua: è la sezione `#chi-siamo` della home.

Viewport di riferimento: 390 (il Figma), 768, 1024, 1280, 1440.

- **Mobile:** come il Figma, tutto in colonna; header con il solo logo (il nome compare da 768 px), Chiama e WhatsApp a icona e il bottone del menu.
- **Da 1024 px:** hero testo a sinistra e foto a destra; selettore con le righe dei servizi a sinistra (due per riga) e pannello fisso (foto sopra, testo sotto) a destra; "Dove operiamo" e "Lavora con noi" su due colonne.
- **Selettore:** due tablist (schede, pillole) che comandano un pannello; frecce, Home/End; tutti i pannelli sono nell'HTML pre-renderizzato, quelli non scelti `hidden`.
- **Overflow:** `overflow-x: clip` su html e body.

## Accessibilità e QA

WCAG 2.2 AA:

- skip link, un h1 per pagina, heading senza salti, alt (vuoti per le decorative);
- focus visibile (navy su chiaro, ambra su scuro);
- tab con `role="tab"`, `aria-selected`, `aria-controls`, roving tabindex;
- moduli con label, `autocomplete`, `aria-required`, riepilogo errori con focus e link ai campi.

`npm run qa`:
- `qa-shots`: screenshot di tutte le pagine a 5 viewport, con controllo di overflow, immagini, richieste fallite e console;
- `qa-checks`: selettore servizi, `?figma=1` ignorato, reduced motion, tastiera, a11y, `tel:` (solo il numero del servizio e `tel:112`) e `wa.me`, title e description unici, JSON-LD valido, contenuti vietati (nomi da `.qa-vietati.txt`).

Lighthouse mobile (`npm run qa:lighthouse`): 100 su Performance, Accessibilità, Best Practice e SEO in tutte le 9 pagine indicizzabili.

## Struttura

```
src/
  assets/figma/  asset del Figma (SVG) + index.ts (FIG)
  assets/fonts/  archivo-display.woff2, figtree.woff2
  components/    Header (barra 112 + header), Footer, Logo, Img, FigIcon (FigImg, MaskIcon), PhotoFrame, TerritoryMap, Reveal,
                 Seo, Contact (pagine interne), RouteLine, Faq, Forms, Icons
  sections/      Hero, About (Chi siamo + carosello che scorre), Needs (selettore), Hygiene (igiene), CallInfo (cosa ci serve sapere), Reviews (recensioni Google che scorrono), Territory (Dove operiamo), JoinUs (con candidatura), Faq, Aids
  pages/         Home, Foto, Dimissioni, Ricoveri, Trasferimenti, ItaliaEstero, Dialisi (template ServicePage),
                 ServiziAssistenza, LavoraConNoi, Privacy, Cookie, registry
  data/          site, services, care, needs, guarantees, reviews, hospitals, territory-map (generato), joinUs, faq, photos, seo, types
```

- **Per aggiungere una pagina:** `PAGES` in `src/data/seo.ts`, `PAGE_LOADERS`/`PAGE_FILES` in `src/pages/registry.ts`, la mappa in `src/entry-server.tsx`.
- **ID di sezione della home:** `#hero #chi-siamo #servizi #igiene #prenotare #dove-operiamo #recensioni #lavora #domande`.
