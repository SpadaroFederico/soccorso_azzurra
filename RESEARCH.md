# RESEARCH — Soccorso Azzurra

Ricerca effettuata il **9 novembre 2026** con ricerca web e lettura delle pagine indicate.

Regola: sul sito entra solo ciò che è in questa tabella con stato "Verificato" o "Dal cliente". Il resto si segnala, non si inventa. I dati del cliente sono quelli del brief e valgono come fonte primaria.

## 1. L'azienda

| Dato | Valore usato | Stato | Fonte |
| --- | --- | --- | --- |
| Nome | Soccorso Azzurra | Dal cliente, coerente con il logo | brief; `logo.jpg` ("Soccorso Azzurra – Servizio Ambulanza") |
| Sede | Grottaglie (TA) | Dal cliente | brief |
| Indirizzo | **non pubblicato**, `[DA FORNIRE]` | Da confermare. Reteimprese riporta "Viale Cipressi 18, 74023 Grottaglie (TA)", ma i dati vengono da fonti pubbliche/utenti, senza data | https://www.reteimprese.it/ambulanze-private/grottaglie |
| Telefono | 388 862 7261 | Dal cliente | brief |
| Altro telefono trovato | 345 346 4781 | **Non usato.** Compare su Reteimprese per "Soccorso Azzurra"; da chiedere al cliente se è un vecchio numero o un secondo recapito | Reteimprese (sopra) |
| Orari | 24 ore su 24, 7 giorni su 7 | Dal cliente | brief |
| Servizi | Dimissioni, ricoveri, trasferimenti, trasporti nazionali ed esteri, dialisi, eventi, accompagnamenti in auto, infermieri/OSS/badanti, fornitura farmasanitari (ausili in prestito: stampelle, girelli e deambulatori, sedie a rotelle, letti ortopedici) | Dal cliente | brief; farmasanitari dal cliente il 14/11/2026 |
| Igiene | Lenzuola monouso in TNT, nessuna lenzuola lavata e riusata; vano sanitario sanificato dopo ogni paziente | Dal cliente | brief; precisato dal cliente il 14/11/2026 |
| Prenotazione | Non servono documenti: bastano le esigenze del paziente (ossigeno, scale senza ascensore, difficoltà motorie, personale a bordo, dettagli del ritiro) | Dal cliente | 14/11/2026 |
| Area | Sede a Grottaglie (TA); provincia di Taranto, Puglia, tutta Italia ed estero | Dal cliente | brief; 14/11/2026 |
| Email | paolotilli98@gmail.com (si mostra l'indirizzo, mai il nome della persona nei testi) | Dal cliente | 14/11/2026 |
| Recensioni | Scheda Google "Soccorso Azzurra" (Grottaglie): 5,0 su 5, 24 recensioni; 6 testi pubblicati senza nomi, tagli segnati con […] dove nominano lo staff | Google Maps | letta il 14/11/2026 (`src/data/reviews.ts`) |
| Lavora con noi | Infermieri, OSS, badanti, liberi professionisti dell'assistenza, volontari (anche senza esperienza), autisti; candidatura solo via WhatsApp o email | Dal cliente | 14/11/2026 |
| Ragione sociale, P.IVA, autorizzazione sanitaria regionale, numero di mezzi, prezzi, recensioni | **non pubblicati** | Mancanti | — |
| Anno di fondazione | 2006 ("dal 2006") | Dal cliente: testo "Chi siamo" del 13/11/2026 (diceva 2008), corretto dal cliente il 14/11/2026 | testo fornito dal cliente |
| Forma giuridica | Organizzazione di volontariato (ODV) iscritta al RUNTS | Dal cliente, stesso testo. Ricerca web del 13/11/2026 senza riscontri: da verificare sul portale RUNTS (numero di iscrizione) | testo fornito dal cliente |
| Responsabile | **non pubblicato** | Il testo del cliente lo nomina, ma per regola di progetto il nome non compare sul sito | — |
| Omonimi da non confondere | "Soccorso Azzurro" (Mantova, gestisce il 118 locale) e "Azzurra Soccorso O.d.v." (Cuggiono, MI) | Enti diversi, nessun legame | https://www.soccorsoazzurro.it/ , https://www.azzurrasoccorso.it/ |

## 2. Ospedali del territorio

I comuni citati (Grottaglie, Taranto, Martina Franca, Manduria e, dal 17/11/2026 su indicazione del cliente, Francavilla Fontana e Brindisi) sono quelli degli ospedali più vicini alla sede, con il nome dell'ospedale (`NEAR_HOSPITALS`). Sul sito gli ospedali compaiono **solo come luoghi serviti** ("dimissioni e trasferimenti da e verso…"), mai come partner o convenzioni, e senza loghi ASL.

| Struttura | Nome usato sul sito | Comune | Indirizzo (solo per verifica, non pubblicato) | Stato | Fonte |
| --- | --- | --- | --- | --- | --- |
| Ospedale SS. Annunziata | Ospedale SS. Annunziata | Taranto | Via Bruno, 74100 Taranto (Presidio Ospedaliero Centrale) | **Verificato**, operativo, con Pronto Soccorso | https://www.sanita.puglia.it/en/web/asl-taranto/-/presidio-ospedaliero-centrale-taranto |
| Stabilimento ospedaliero "San Giuseppe Moscati" | Ospedale San Giuseppe Moscati | Statte | Via per Martina Franca, 74010 Statte (TA) | **Verificato**, operativo, parte del Presidio Centrale ASL Taranto | sanita.puglia.it (risultati), https://www.qsalute.it/ospedale-di-statte/ |
| Ospedale Valle d'Itria | Ospedale Valle d'Itria | Martina Franca | Via S. Francesco da Paola 1, 74015 Martina Franca | **Verificato**, operativo | https://www.sanita.puglia.it/en/web/asl-taranto/-/presidio-ospedaliero-valle-d-itria |
| Ospedale "Marianna Giannuzzi" | Ospedale Marianna Giannuzzi | Manduria | Via Mandonion, 74024 Manduria (Presidio Orientale) | **Verificato**, operativo, con Pronto Soccorso | https://www.sanita.puglia.it/en/web/asl-taranto/-/presidio-ospedaliero-orientale |
| Ospedale San Marco | Presidio San Marco | Grottaglie | Via G. Pignatelli, 74023 Grottaglie (da directory: qsalute, micuro) | **Verificato con nota**: riconvertito in presidio post-acuzie e territoriale (PPA/PTA). Attivi lungodegenza, riabilitazione, ospedale di comunità e punto di primo intervento; lavori in corso a marzo 2026. Sul sito è indicato come "Presidio San Marco", senza attribuirgli reparti per acuti | https://www.buonasera24.it/news/cronaca/915953/ospedale-san-marco-lavori-in-linea-presto-nuovi-servizi-e-40-posti-in-riabilitazione.html , https://oraquadra.info/2025/06/18/il-circolo-pd-di-grottaglie-rilancia-il-ruolo-dei-comuni-nella-sanita-locale-riunione-dedicata-al-futuro-del-san-marco/ , https://www.corriereditaranto.it/2023/12/01/il-san-marco-di-grottaglie-non-chiudera/ |
| Ospedale "Dario Camberlingo" | Ospedale Dario Camberlingo | Francavilla Fontana (BR) | ASL Brindisi | **Verificato** (17/11/2026), operativo; aggiunto dal cliente tra gli ospedali più vicini | https://www.qsalute.it/ospedale-di-francavilla-fontana/ , documenti ASL BR su sanita.puglia.it |
| Ospedale "Antonio Perrino" | Ospedale Antonio Perrino | Brindisi | SS 7 per Mesagne, ASL Brindisi | **Verificato** (17/11/2026), operativo; aggiunto dal cliente tra gli ospedali più vicini | https://sanita.puglia.it/documents/36031/245289927/Carta+dei+servizi+UFA+2023/e76247bb-3bd2-4622-896e-ebd7cc461d23 |
| Nuovo Ospedale San Cataldo | **non pubblicato** | Taranto | — | **Non operativo**: apertura rinviata, primo paziente previsto a marzo 2028 (audizione in commissione regionale, maggio 2026) | https://www.vocedelpopolo.org/2026/05/05/san-cataldo-di-taranto-apertura-rinviata-2028/ , https://www.tarantotoday.it/attualita/taranto-rischio-slittamento-apertura-nuovo-ospedale-san-cataldo-08-02-2026.html |

Coordinate dei comuni per la mappa stilizzata (centri abitati, valori arrotondati, uso solo grafico): Taranto 40.47 N, 17.24 E; Statte 40.56 N, 17.20 E; Grottaglie 40.53 N, 17.43 E; Martina Franca 40.70 N, 17.34 E; Manduria 40.40 N, 17.63 E.

### Mappa delle tratte (12/11/2026)

- Confini delle province: openpolis/geojson-italy, `limits_IT_provinces.geojson` (limiti ISTAT), licenza CC BY 4.0. Generati con `scripts/build-map.mjs`.
- Proiezione Web Mercator, la stessa di Google Maps e OpenStreetMap; verificata sovrapponendo i confini alle tile di OpenStreetMap.
- Posizioni degli ospedali: OpenStreetMap/Nominatim (12/11/2026). SS. Annunziata 40.4651, 17.2481; San Giuseppe Moscati 40.5396, 17.2771 (Via per Martina Franca, Statte: non nel centro di Statte); Valle d'Itria 40.7058, 17.3438; Marianna Giannuzzi 40.4027, 17.6399. Sede: centro di Grottaglie 40.5362, 17.4342 (indirizzo esatto [DA FORNIRE]). Comuni di riferimento: Castellaneta, Ginosa. Attribuzione "© ISTAT, openpolis, OpenStreetMap" nell'angolo della mappa.

## 3. Mercato e concorrenza (SEO)

| Dato | Valore | Stato | Fonte |
| --- | --- | --- | --- |
| SERP "ambulanza privata Taranto" | Dominata da portali nazionali con una pagina per città (ambulanza.it, ambulanza.eu, niino.it, assistiamote.it, trasportoambulanzaprivata.it) e da elenchi (PagineGialle, Reteimprese, Virgilio). Pochi operatori locali con un sito proprio | Verificato (8–9 nov 2026) | ricerche web, vedi SEO.md |
| Pattern dei title | "Ambulanza Privata Taranto: Servizio Rapido e Sicuro 24/7", "Ambulanza Privata Manduria 24/7", "Ambulanza Taranto, Ambulanza Privata Taranto Trasporto in Italia e Estero" | Verificato | assistiamote.it, ambulanza.it |
| Intenti ricorrenti | Dimissioni (spesso dall'Ospedale SS. Annunziata), dialisi, chemioterapia, lunghe distanze, costo | Verificato | assistiamote.it/taranto, assistiamote.it/manduria |
| Prezzi dei concorrenti | Pubblicati "da € 110" (dimissione con autista e soccorritore) | Verificato. **Non usato**: i prezzi di Soccorso Azzurra non sono noti | assistiamote.it |
| Domande reali delle famiglie | Chi paga il trasporto alla dimissione; con quanto preavviso; quanto costa; se un familiare può salire | Verificato (forum e articoli) | disabili.com, ilrestodelcarlino.it, businessonline.it, ausl.mo.it |
| Domanda di lavoro per badanti e OSS in provincia | Richieste frequenti di badanti a Martina Franca, Crispiano, Grottaglie, Manduria; infermieri con P.IVA cercati da strutture della provincia | Verificato | cronoshare.it, it.indeed.com |

## 4. Cose NON inserite perché non verificate o non autorizzate

- Indirizzo esatto, ragione sociale, P.IVA, autorizzazione sanitaria regionale, numero di mezzi, prezzi, recensioni, foto dei mezzi (tranne quella della hero).
- Il numero 345 346 4781 (trovato su Reteimprese, non confermato dal cliente).
- Nuovo Ospedale San Cataldo (non operativo).
- Qualsiasi convenzione con ASL o ospedali.
- Nomi delle persone (titolari e collaboratori), partner, compensi dei collaboratori, formula di fornitura degli ausili (noleggio o vendita).
