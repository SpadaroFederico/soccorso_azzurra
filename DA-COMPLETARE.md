# DA COMPLETARE — cosa serve dal cliente prima della pubblicazione

Il sito non inventa nulla. Qui c'è tutto ciò che manca o va confermato, e dove si cambia nel codice.

## 1. Dati mancanti [DA FORNIRE]

| Cosa | Dove si cambia | Note |
| --- | --- | --- |
| ~~Dominio definitivo~~ | **https://soccorsoazzurra.it** (4/12/2026), in `SITE.defaultUrl` e `prerender.mjs` | Fatto: canonical, sitemap, Open Graph, JSON-LD, robots.txt, llms.txt e manifest usano questo dominio |
| Indirizzo della sede (via e civico) | `SITE.legal.indirizzo` in `src/data/site.ts` | Compare nel footer e nel JSON-LD (`streetAddress`). Online (Reteimprese) risulta "Viale Cipressi 18, Grottaglie": **va confermato**, non è stato pubblicato |
| Ragione sociale e P.IVA | oggi **non esistono**: tolte dal sito (footer, `site.ts`, privacy) il 12/11/2026 | Quando ci saranno: aggiungere `ragioneSociale` e `piva` a `SITE.legal`, nel footer e al punto 1 (Titolare) di `src/pages/Legal.tsx`. Fino ad allora il titolare è indicato come "Soccorso Azzurra, con sede a Grottaglie (TA)" |
| Fornitori di hosting e di posta | `src/pages/Legal.tsx`, punto 5 | Oggi citati in modo generico ("il fornitore di hosting", "il fornitore della casella email"). Vanno nominati quando sono scelti (es. Netlify/Cloudflare, Gmail/Aruba) |
| Conservazione delle candidature | `src/pages/Legal.tsx`, punto 7 | Scritto "fino a 24 mesi": va confermato dal cliente, che poi deve davvero cancellare le email più vecchie |
| Autorizzazione sanitaria regionale (estremi) | `SITE.legal.autorizzazione` | Oggi non compare da nessuna parte. Quando arriva, va aggiunta al footer: per un servizio sanitario è un elemento di fiducia forte |
| Foto reali (spazi del design Figma) | **Hero: «Pronti a partire»** (960×480, dal 15/11/2026; serve l'originale più grande, almeno 1600 px di lato corto, perché sugli schermi ad alta densità è morbida). **La foto delle due ambulanze a Grottaglie** (ex hero, ora prima del carosello; post Instagram salvato, ora in `materiali/img1_files`, fuori da `public`): sulle fiancate si legge il vecchio numero **347 810 4175** e, in piccolo, una scritta di donazione di una ditta (da valutare: il brief vieta riferimenti a partner). **Foto dei servizi:** nessuna, per scelta del cliente (15/11/2026): solo il riquadro illustrato con l’icona, e ogni foto compare una volta sola nel sito | Almeno 1600 px di lato lungo, ritaglio sicuro sia in 16:10 (mobile) sia in 4:5 (hero e da 1024 px). Mezzi, personale, vano sanitario; niente volti di pazienti senza consenso, niente loghi di altre organizzazioni, niente croci rosse |
| Foto notturna a Grottaglie (manifestazione «Mediterraneo») | `materiali/ambulanza-grottaglie-notte-DA-RIFARE.webp` | Il cliente la sta rifacendo: nella versione del 17/11/2026 sul mezzo c'è scritto «SOCCORSO PUBBLICO». Quando arriva: `/photos`, varianti, voce in `photos.ts` e `gallery.ts` |
| Foto per il carosello e la pagina Foto | `src/data/gallery.ts`, `src/data/photos.ts` | **Fatto (15/11/2026)**: 6 foto vere del cliente (la hero e 5 arrivate a 960×480). Se arrivano gli originali più grandi (almeno 1600×2000 o il file del telefono), si sostituiscono in `/photos`. La foto dell'evento a Taranto (`materiali/manifestazione-taranto-con-scritte.webp`) non è usata per le scritte Instagram sopra: serve la versione senza |
| Chi siamo: RUNTS (anno 2006 confermato dal cliente il 14/11/2026) | `src/data/about.ts`, JSON-LD `foundingDate` in `src/components/Seo.tsx` | Dal testo del cliente (13/11/2026), non trovati online. **Da confermare** l'iscrizione al RUNTS come ODV; se possibile, il numero di iscrizione da aggiungere al footer. Il nome del responsabile presente nel testo non è stato pubblicato (regola di progetto) |
| Numero di mezzi, anni di attività, prezzi, recensioni | — | Non pubblicati. Le recensioni vanno raccolte vere (vedi Google Business Profile) |
| Testi di privacy e cookie | `src/pages/Legal.tsx` | Sono **bozze** (indicizzabili dal 7/12/2026, senza segnaposto visibili). Vanno completate e verificate da un legale: basi giuridiche, tempi di conservazione, fornitori di hosting e moduli |

## 2. Da chiarire con il cliente

- [ ] **Secondo numero di telefono.** Su Reteimprese, per "Soccorso Azzurra", compare **345 346 4781**. Il sito usa solo 388 862 7261. È un vecchio numero da far correggere sugli elenchi?
- [ ] **Lavora con noi: condizioni della collaborazione.** Compensi, percentuali e condizioni economiche **non** sono sul sito e vanno definiti con il cliente. Il sito dice solo che il collaboratore "può essere segnalato e proposto alle famiglie".
- [ ] **Presidio San Marco (Grottaglie).** È riconvertito in presidio post-acuzie e territoriale (RESEARCH.md §2). Va confermato con il cliente che ci fa trasporti, per dimissioni da lungodegenza o riabilitazione.

## 3. Risposte da confermare [DA CONFERMARE]

Il sito le contiene come risposte prudenti; se una non è vera, va corretta in `src/data/faq.ts`, `src/data/services.ts` o nelle pagine indicate.

- [ ] "Un familiare può salire a bordo e accompagnare il paziente" (FAQ home, dimissioni, ricoveri).
- [ ] "Ci organizziamo anche quando il preavviso è breve" (FAQ preavviso dimissione). Esiste un preavviso minimo consigliato?
- [ ] "Se preferisci, dacci il recapito del reparto di arrivo e ci accordiamo noi" (FAQ trasferimenti).
- [ ] Dialisi: "Se una seduta si sposta, ci avvisi e riorganizziamo"; tutte le sedute con andata e ritorno.
- [ ] Composizione del personale a bordo ("Personale qualificato di Soccorso Azzurra"): soccorritori, infermiere, medico su richiesta?
- [ ] Italia/estero: rimpatri dall'estero via terra, "facciamo anche il viaggio inverso". Ci sono paesi esclusi?
- [ ] Assistenza: modalità di infermieri, OSS e badanti (a domicilio, in ospedale, per quante ore).
- [ ] Eventi: per quali eventi e con quale presenza (mezzo, personale).

## 4. Google Business Profile (SEO locale)

Per "ambulanza privata Taranto" e "ambulanza privata Grottaglie" la scheda Google conta quanto il sito.

- [ ] Creare o rivendicare la scheda su business.google.com.
- [ ] **Nome:** "Soccorso Azzurra", identico al sito, senza parole chiave aggiunte.
- [ ] **Categoria principale:** "Servizio di ambulanza". Categoria secondaria possibile: "Servizio di trasporto medico".
- [ ] **Telefono:** +39 388 862 7261. **Orari:** aperto 24 ore, tutti i giorni.
- [ ] **Indirizzo:** la sede di Grottaglie. Se non è aperta al pubblico, nasconderlo e impostare l'area servita: provincia di Taranto, Taranto, Grottaglie, Martina Franca, Manduria.
- [ ] **Sito web:** https://soccorsoazzurra.it. Per prenotare: telefono e WhatsApp (la pagina Contatti è stata tolta).
- [ ] Foto reali dei mezzi; servizi descritti con le stesse parole del sito.
- [ ] Chiedere recensioni **vere** ai clienti.
- [ ] Nome, telefono e indirizzo identici anche su Reteimprese, PagineGialle e Virgilio (oggi Reteimprese riporta l'altro numero).

## 5. Dopo la pubblicazione

- [ ] Google Search Console: verificare il dominio e inviare `/sitemap.xml`.
- [ ] Controllare i dati strutturati con il test dei risultati multimediali, dopo aver compilato i [DA FORNIRE].
- [ ] Verificare volumi e posizioni delle parole chiave di `SEO.md`.
- [ ] Se si aggiungono statistiche o mappe esterne: aggiornare la cookie policy e valutare il banner di consenso.

- [ ] **Profili social** (Instagram, Facebook): gli indirizzi esatti, da aggiungere a `sameAs` nel JSON-LD (`src/components/Seo.tsx`) accanto alla scheda Google. Aiutano Google e le IA a riconoscere l’attività.
