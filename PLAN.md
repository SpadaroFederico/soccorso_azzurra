# PLAN — Soccorso Azzurra

> **Revisione 12/11/2026: design Figma.** La home e lo stile del sito ora seguono il file Figma "Untitled" (https://www.figma.com/design/THzDywq40Bx6ZbIiq2Wu8R/Untitled?node-id=1-2, home mobile 390 px). Su scelta del cliente il Figma prevale sulle regole estetiche precedenti (palette dal logo, niente card/pill/ombre, Atkinson). Palette, tipografia e struttura aggiornate sono in CLAUDE.md; le sezioni sotto su palette, tipografia e ritmo descrivono la versione precedente e restano come storico.

Sito vetrina multipagina pre-renderizzato di **Soccorso Azzurra**: ambulanza privata con sede a Grottaglie (TA). Opera in tutta la provincia di Taranto, fa trasferimenti in Italia e all'estero ed è attiva 24/7.

Riferimento di livello: Nausicaa (`../nausicaa-ref`). Ne copiamo il metodo, non l'estetica.

## Cosa prendo da Nausicaa

| Pattern Nausicaa | Come lo uso qui |
| --- | --- |
| Token in `@theme` con l'origine di ogni colore dal logo | Stesso formato: ogni colore ha il suo ruolo nel logo (vedi Palette) |
| Scala fluida in `:root` (`--t-hero` con `clamp(…, min(vw, vh), …)`, `--t-h2`, `--t-h3`, `--t-lead`, `--t-body`), `--gutter`, `--wrap`, `--section-y`, `--header-h`, z-index nominati | Identico. Corpo `--t-body` 1.125rem (18 px): il pubblico include persone anziane |
| `.t-hero .t-h2 .t-h3 .t-lead .t-label .t-num` in `@layer components` | Identico. `.t-hero` **non** in maiuscolo (qui non c'è il jazz, c'è la calma) |
| `.btn` (min-height 3.25rem, raggio 2px, bordo 1.5px, `--ease-out-expo`, `:active` −1px) + varianti per fondo chiaro e scuro | Identico. Varianti `btn-call` (arancio cornice scurito), `btn-wa`, `btn-ink`, `btn-ghost`, `btn-outline` |
| `.link` (sottolineatura sottile che si accende), `.nav-link` (riga da sinistra in `scaleX`) | Identici, con la riga in ambra ECG |
| `.grid-lines` (gap 1px sul colore linea, figli sul fondo) | Struttura delle pagine dei servizi (metadati, altri trasporti). **Nessuna card con ombra** |
| `.line-mask` (titolo hero che sale riga per riga da `y: 110%`) | Identico, ma in CSS: le pagine sono pre-renderizzate e l'animazione deve partire prima dell'idratazione (LCP) |
| Helper `enter(delay, from)` per la coreografia hero | `src/lib/motion.ts`: restituisce classe e variabili CSS (`--d`, `--fx`, `--fy`). Stessa API, nessuno stato nascosto lato server |
| `Reveal` che con reduced motion o Figma restituisce il tag statico | Il tag è sempre statico. Lo stato nascosto esiste solo se `<html>` ha `.js-reveal`, aggiunta da uno script inline quando il movimento è consentito e non siamo in Figma. L'ingresso lo fa `inView` di Motion. Così niente mismatch di idratazione |
| `Img` con srcset WebP, `priority` → eager + `fetchPriority="high"` | Identico (`src/components/Img.tsx`) |
| `LazyMotion features={domAnimation} strict` + `MotionConfig reducedMotion="user"` | Identico, con le feature caricate in modo asincrono per stare sotto i 90 kB gzip |
| Header trasparente sulla hero, solido e più basso dopo 32 px; menu mobile a tutto schermo con voci `t-h2` in sequenza, blocco scroll, Escape e resize ≥ 1024 che chiudono, `aria-expanded`/`aria-controls`, CTA in fondo | Identico. In fondo al menu: Chiama, WhatsApp, avvertenza 112 |
| Indice in fondo alla hero (le 4 cose che il negozio è) | Sostituito dal selettore "Di cosa hai bisogno?" subito sotto la hero (i 4 ★ in testa), aperto dalla curva della fascia del logo |
| Hero mobile ridisegnata, non impilata | Logo e numero in alto, poi titolo, CTA a tutta larghezza; il selettore diventa una fisarmonica |
| Parallax del mouse su tre piani con `useSpring`, solo mouse, solo desktop | Tre piani: anello del logo, tracciato ECG, punti della mappa. Ampiezze 6/12/18 px |
| `.grain` solo sulle sezioni scure | Sì, sul navy profondo (opacità 0.045): il logo ha superfici piene, la grana dà profondità senza gradienti |
| Contenuti in `src/data/*.ts` tipizzati, sezioni in `src/sections/` | Identico |
| Script: `optimize-images`, `logo-parts`, `og-image` (foto della hero in `?figma=1`), `qa-shots`, `qa-section`, `qa-checks` | Identici ed estesi a **tutte le pagine**, più i controlli su `tel:`, `wa.me`, title/description unici e JSON-LD |
| `RESEARCH.md` (Dato, Valore usato, Stato, Fonte), `README.md` con la tabella comandi | Identici |
| Microcopy onesto ("prima lo strumento, poi il preventivo") | "Siamo un servizio privato e programmato. Per un'emergenza sanitaria si chiama il 112: arriva prima e fa un altro mestiere." |

**Cosa non prendo:** nero, disco arancio, maiuscolo jazz, GSAP, Lenis.

## Concetto: "la calma di chi sa cosa fare"

Chi arriva sul sito è in ansia, spesso dal telefono, spesso per un genitore anziano. Il sito deve abbassare il battito: precisione clinica e calore umano.

- **Un solo elemento audace:** il numero di telefono, grande e tipografico, sempre a portata di mano, con il segnale "Attivi adesso" che respira.
- **Il resto è disciplina:** hairline, grandi titoli in Archivo esteso, vuoti.
- **Elementi della composizione:**
  - le **linee di percorso** (partenza → arrivo) che si disegnano allo scroll;
  - la **mappa stilizzata** dei comuni con ospedale;
  - il **segno del logo**: l'anello, la curva della fascia azzurra, il tracciato ECG ambra. Non si ridisegna il marchio: si riprendono le sue forme come struttura.
- **Niente:** icone in un rettangolo, card arrotondate, ombre morbide, glass, pill decorative, gradienti decorativi.

## Palette (estratta con `scripts/extract-palette.mjs`)

| Token | HEX | Origine nel logo | Uso |
| --- | --- | --- | --- |
| `navy` | `#2D3660` | stella della vita, parte bassa | titoli, numero di telefono, fondi pieni |
| `navy-letter` | `#2F406E` | lettering "SOCCORSO AZZURRA" | link e dettagli su chiaro |
| `deep` | `#1E2547` | navy scurito (non nel logo) | fondo profondo, con grana |
| `blue` | `#3B5181` | fascia inferiore, sfumatura media | fondo "colore del brand" |
| `azure` | `#5A86C4` | fascia inferiore | **solo superfici e linee** (ink 4.09:1: non regge come testo normale) |
| `sky` | `#63A2CE` | punta alta della stella | fondo della fascia indice e di "Lavora con noi" (ink 5.50:1) |
| `mist` / `paper` | `#E8F0F9` / `#F5F8FC` | bianco del cerchio velato d'azzurro | fondi chiari |
| `amber` | `#D18928` | tracciato ECG | linee di percorso, punto "attivi", righe di nav. **Mai testo su chiaro** (2.87:1) |
| `amber-soft` | `#F0B45E` | ECG schiarito | testo-accento su scuro |
| `orange` / `call` | `#CC5B1D` / `#A84A12` | cornice arancio / scurita | bottone "Chiama" (bianco 5.75:1) |
| `wa` | `#176A41` | verde WhatsApp scurito | bottone WhatsApp (bianco 6.62:1) |
| `ink` / `muted` | `#1B2348` / `#4A5675` | navy profondo / neutro bluastro | testo / testo secondario |

**Contrasti verificati** (`node scripts/contrast.mjs`):

| Coppia | Rapporto |
| --- | --- |
| ink su paper | 14.28 |
| navy su bianco | 11.61 |
| bianco su deep | 14.88 |
| `#B7C8E2` su navy | 6.84 |
| amber-soft su deep | 8.08 |
| bianco su blue | 7.84 |
| mist su blue | 6.81 |
| ink su sky | 5.50 |
| muted su paper | 6.85 |
| bianco su call | 5.75 |
| bianco su wa | 6.62 |

Esclusi come testo: amber su bianco (2.87), azure su bianco (3.23), ink su azure (4.09).

## Tipografia

- **Display: Archivo Variable**, asse di larghezza a 112–125 e pesi 600–800. Il lettering del logo è largo, geometrico e pesante: Archivo esteso ci dialoga senza imitarlo. È sottoinsiemato da `scripts/fonts.mjs` (88 → 35 kB).
- **Testo: Atkinson Hyperlegible Next Variable** (Braille Institute): lettere inconfondibili, pensate per chi vede poco.
- Scala in `:root`:

  | Token | Valore |
  | --- | --- |
  | `--t-hero` | `clamp(2.6rem, min(7vw, 10.5vh), 6.25rem)` |
  | `--t-h2` | `clamp(2.1rem, 4.6vw, 4.5rem)` |
  | `--t-h3` | `clamp(1.375rem, 2vw, 1.75rem)` |
  | `--t-lead` | `clamp(1.1875rem, 1.4vw, 1.375rem)` |
  | `--t-body` | 1.125rem |
  | `--t-phone` | `clamp(2.75rem, 6.4vw, 6rem)` |

- Titoli in sentence case. Maiuscolo solo per i metadati (`.t-label`, per esempio "Trasporto programmato").

## Struttura e ritmo

| # | Sezione (`src/sections`) | Fondo | Composizione |
| --- | --- | --- | --- |
| 1 | Hero | bianco, chiusa dalla curva `deep` | logo, H1 a righe, lead (sede a Grottaglie), numero gigante con "Attivi adesso", Chiama/WhatsApp, avvertenza 112 |
| 2 | Needs ("Di cosa hai bisogno?") | `deep` + grana | selettore a 6 situazioni (i 4 ★, dialisi, assistenza e ausili): una sola aperta, con foto (`PhotoFrame`), descrizione, percorso, 3 passi e link alla pagina. In fondo "Su ogni trasporto": i 4 fatti di "Cosa ci distingue" in una riga |
| 3 | Hospitals | `paper` | titolo ed elenco a sinistra, mappa stilizzata a destra |
| 4 | JoinUs | `sky` | una fascia: domanda, una frase, "Candidati come collaboratore" |
| 5 | Faq | bianco | `details` con hairline |

Revisione del 9/11/2026 (richiesta del cliente): home corta e dinamica, chi entra vede solo la sua situazione; CTA Chiama/WhatsApp solo in header, hero e footer; niente barra fissa in basso.

**Pagine:**
- Dimissioni, Ricoveri, Trasferimenti, Italia/estero e Dialisi usano lo stesso schema:
  - hero con H1 a righe e linea di percorso che si disegna;
  - blocco telefono;
  - striscia di metadati in `.grid-lines` (Mezzo, Chi viene, Quando, Dove);
  - Cosa succede (3 passi), Cosa preparare, FAQ, altri servizi, contatto.
- Servizi e assistenza, Lavora con noi (con il modulo di candidatura), Contatti (con il modulo), Privacy e Cookie (bozze, `noindex`).

## Motion

- Ease `--ease-out-expo` (0.22, 1, 0.36, 1).
- **Coreografia hero** (in CSS, prima dell'idratazione):

  | Momento | Animazione | Tempi |
  | --- | --- | --- |
  | Logo | si assesta: scala 0.9 → 1, rotazione −8° → 0 | 0 ms |
  | Titolo | righe del titolo dalla maschera | 150/270/390 ms |
  | Lead e numero | entrano | 480 ms |
  | CTA | entrano | 620 ms |
  | Curva del selettore | entra | 760 ms |

- **Reveal:** una volta per sezione, non per ogni elemento.
- **Dettaglio vivo:** uno solo, il punto "Attivi adesso" che respira.
- **Linee di percorso:** si disegnano allo scroll (`pathLength`, con CSS `stroke-dashoffset`).
- **Parallax:** del mouse, su tre piani (solo desktop).
- Solo transform e opacity.
- Con `prefers-reduced-motion` o `?figma=1` tutto è statico e completo.

## Tecnica

- React 19 + TS + Vite + Tailwind v4 + Motion.
- Pre-render proprio (`entry-server.tsx` + `scripts/prerender.mjs`): HTML completo per ogni URL, poi `hydrateRoot`. In `?figma=1` il client fa `createRoot`, che rende DOM statico senza mismatch.
- Bundle principale < 90 kB gzip: niente librerie di icone, poche SVG inline, una pagina per chunk. Risultato: 85,5 kB di JS iniziale.
- Modulo contatti e candidature: `FORM_ENDPOINT` in `src/data/site.ts` (segnaposto). Senza endpoint, il fallback è WhatsApp con il messaggio già composto.
- Keyword per pagina: vedi `SEO.md`.

## Fasi e commit

| Fase | Contenuto |
| --- | --- |
| 0 | Ricerca + piano |
| 1 | Fondamenta (token, componenti, prerender, script logo/font/immagini) |
| 2 | Home, una sezione alla volta |
| 3 | Pagine interne |
| 4 | QA (script estesi), correzioni, Lighthouse |
| 5 | Documentazione finale |
