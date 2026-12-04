# SEO — mappa delle parole chiave di Soccorso Azzurra

Ricerca dell'8–9 novembre 2026, con fonti in RESEARCH.md §3. Lo strumento di ricerca web non restituisce i volumi né i blocchi "Le persone hanno chiesto anche" di Google.IT: i volumi vanno verificati con Search Console e Keyword Planner dopo il lancio.

## Cosa dice la SERP

- **Concorrenza.** Per "ambulanza privata Taranto" e "ambulanza privata Grottaglie" la prima pagina è occupata da portali nazionali con pagine città quasi identiche (ambulanza.it, ambulanza.eu, niino.it, assistiamote.it, trasportoambulanzaprivata.it) e da elenchi (Reteimprese, Virgilio, PagineGialle). Mancano siti di operatori locali con contenuti veri. Il vantaggio di Soccorso Azzurra è essere **un operatore reale, con sede a Grottaglie**, che conosce gli ospedali del territorio.
- **Lessico del settore** (da usare in modo naturale): trasporto infermi, trasporto dializzati, trasporto disabili, trasporti nazionali ed esteri, accompagnamento visite mediche, dimissioni, trasferimento interospedaliero.
- **Il modificatore "24/7" o "24h"** compare in quasi tutti i title concorrenti. Per Soccorso Azzurra è un fatto, quindi lo usiamo.
- **Intenti reali:** dimissioni dal SS. Annunziata, dialisi, costo, preavviso, accompagnatore a bordo.

## Mappa finale: una parola chiave principale per pagina

| Pagina | Principale (title + H1) | Varianti usate nel testo |
| --- | --- | --- |
| `/` | ambulanza privata Taranto | ambulanza privata Grottaglie, ambulanza privata 24 ore, trasporto infermi provincia di Taranto, ambulanza privata Martina Franca, ambulanza privata Manduria, Soccorso Azzurra |
| `/dimissioni-ospedaliere` | dimissioni ospedaliere in ambulanza Taranto | rientro a casa dall'ospedale in ambulanza, trasporto in barella a domicilio, trasporto anziani allettati |
| `/ricoveri-in-ospedale` | ambulanza per ricovero Taranto | trasporto in ospedale per ricovero, ambulanza privata per ricovero, trasporto in barella in ospedale |
| `/trasferimenti-tra-ospedali` | trasferimento in ambulanza tra ospedali | trasferimento ospedale–clinica, trasferimento in RSA, trasporto interospedaliero provincia di Taranto |
| `/trasporti-ambulanza-italia-estero` | trasporto in ambulanza Italia ed estero | ambulanza per lunghe distanze, trasferimento paziente in altra regione, rimpatrio sanitario in ambulanza |
| `/trasporto-dializzati` | trasporto dializzati Taranto | trasporto pazienti dialisi Grottaglie / Martina Franca / Manduria, accompagnamento al centro dialisi |
| `/servizi-e-assistenza` | infermieri e badanti a domicilio Taranto | OSS a domicilio, accompagnamento in auto a visite mediche, ambulanza per eventi e manifestazioni, letti ortopedici e sedie a rotelle Taranto |
| `/lavora-con-noi` | lavoro infermiere OSS badante Taranto | collaborazione infermieri liberi professionisti, lavoro badante provincia di Taranto |
| `/privacy`, `/cookie` | — | `noindex` (bozze), fuori dalla sitemap |

**Anti-cannibalizzazione.**
- La home punta al termine generico e linka le pagine con anchor descrittivi.
- Nessuna pagina città clone: Grottaglie, Martina Franca e Manduria vivono nella sezione ospedali, nei testi delle pagine servizio e in `areaServed`.

## Title e description

I testi sono in `src/data/seo.ts`. `scripts/prerender.mjs` blocca la build se un title supera 60 caratteri o una description 155, e `scripts/qa-checks.mjs` verifica che siano unici.

## Regole tecniche implementate

- Un solo H1 per pagina, con la parola chiave. Gli H2/H3 portano le varianti, senza salti.
- Canonical assoluto (variabile `SITE_URL`), Open Graph e Twitter card, `lang="it"`, URL senza accenti.
- JSON-LD nel `<head>` di ogni pagina:
  - `MedicalBusiness`: name "Soccorso Azzurra", telephone, address a Grottaglie con via `[DA FORNIRE]`, `areaServed` con provincia, 4 città e Italia, `openingHoursSpecification` 24/7;
  - `Service` sulle pagine servizio;
  - `FAQPage` dove ci sono FAQ;
  - `BreadcrumbList` sulle pagine interne.
- `sitemap.xml` e `robots.txt` generati in build.
- Google Business Profile: vedi DA-COMPLETARE.md.
