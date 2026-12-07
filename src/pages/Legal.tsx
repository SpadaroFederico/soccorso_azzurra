import type { ReactNode } from 'react';
import { COOKIE_NOTICE_KEY } from '../components/CookieNotice';
import { SITE } from '../data/site';
import { Breadcrumbs } from './ServicePage';
import { withBase } from '../lib/url';

/**
 * Informativa privacy (art. 13 GDPR) e cookie policy, scritte sui trattamenti reali del sito:
 * nessun database, nessun cookie di profilazione o statistica, candidatura con due bottoni che aprono WhatsApp o la posta con il messaggio già scritto.
 * Struttura come i generatori di policy (iubenda e simili); i punti [DA ...] sono in DA-COMPLETARE.md.
 * Privacy indicizzabile e nella sitemap; cookie policy in noindex (7/12/2026). Nessun'altra pagina è in noindex, tranne la 404.
 */
const UPDATED = '12 novembre 2026';

function LegalPage({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-white" aria-labelledby="page-title">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-mist lg:-top-40 lg:-right-40 lg:size-[34rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[26rem] rounded-full border-[1.25rem] border-mist/70 lg:-top-64 lg:-right-64 lg:size-[52rem] lg:border-[2rem]" />
      <div className="wrap pt-8 pb-(--section-y) lg:pt-14">
        <Breadcrumbs label={label} />
        <h1 id="page-title" className="t-h2 mt-8 text-navy">
          {title}
        </h1>
        <p className="mt-4 text-muted">Ultimo aggiornamento: {UPDATED}</p>
        <div className="mt-10 max-w-[70ch] space-y-5 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h2]:mt-12 [&_h2]:text-[1.5rem] [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </section>
  );
}

const Contacts = () => (
  <>
    telefono <a href={SITE.phone.href}>{SITE.phone.display}</a>, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
  </>
);

export function Privacy() {
  return (
    <LegalPage label="Privacy" title="Informativa privacy">
      <p>
        Questa informativa spiega come {SITE.name} tratta i dati personali di chi visita questo sito, invia una candidatura o ci contatta, ai sensi dell’art. 13
        del Regolamento (UE) 2016/679 (GDPR) e del Codice privacy (d.lgs. 196/2003).
      </p>

      <h2>1. Titolare del trattamento</h2>
      <p>
        {SITE.name}, con sede a {SITE.city} ({SITE.province}). Per qualsiasi domanda sui tuoi dati: <Contacts />.
      </p>

      <h2>2. Quali dati trattiamo</h2>
      <h3>Dati di navigazione</h3>
      <p>
        Quando apri una pagina, il server che ospita il sito registra automaticamente alcuni dati tecnici: indirizzo IP, data e ora, pagina richiesta, tipo di
        browser e dispositivo. Servono a far funzionare il sito e a proteggerlo; non li usiamo per identificarti né per profilarti.
      </p>
      <h3>Dati della candidatura</h3>
      <p>
        Se ti candidi dalla sezione «Lavora con noi»: il tuo numero di telefono o indirizzo email e quello che scrivi nel messaggio (di solito nome, figura,
        zona, disponibilità, esperienza ed eventualmente il curriculum). Il sito non raccoglie e non conserva questi dati: i bottoni «Candidati su WhatsApp» e
        «Candidati via email» aprono WhatsApp o il tuo programma di posta con un messaggio già indirizzato a {SITE.name}, e sei tu a completarlo e a spedirlo.
        Nel messaggio non inserire dati sulla salute o altri dati particolari: non servono per valutare la candidatura.
      </p>
      <h3>Dati che ci comunichi per telefono o WhatsApp</h3>
      <p>
        Se ci chiami o ci scrivi per un trasporto: i tuoi recapiti, quelli del paziente, partenza, arrivo, orari e le informazioni sulla salute strettamente
        necessarie a organizzare il trasporto in sicurezza (per esempio se il paziente deve viaggiare in barella).
      </p>

      <h2>3. Perché li trattiamo e su quale base giuridica</h2>
      <ul>
        <li>
          <strong>Valutare la tua candidatura e ricontattarti:</strong> misure precontrattuali adottate su tua richiesta (art. 6, par. 1, lett. b GDPR). Per i
          curriculum e le candidature inviati spontaneamente non serve il consenso (art. 111-bis del Codice privacy).
        </li>
        <li>
          <strong>Rispondere alle richieste e organizzare il trasporto:</strong> esecuzione del servizio richiesto (art. 6, par. 1, lett. b). Le informazioni
          sulla salute sono trattate per finalità di assistenza sanitaria, da personale tenuto al segreto professionale (art. 9, par. 2, lett. h e par. 3).
        </li>
        <li>
          <strong>Sicurezza e funzionamento del sito:</strong> legittimo interesse del titolare a proteggere il sito (art. 6, par. 1, lett. f).
        </li>
        <li>
          <strong>Adempiere a obblighi di legge</strong>, per esempio fiscali e contabili: art. 6, par. 1, lett. c.
        </li>
      </ul>
      <p>Non usiamo i tuoi dati per marketing, non li vendiamo e non prendiamo decisioni basate unicamente su trattamenti automatizzati.</p>

      <h2>4. È obbligatorio fornire i dati?</h2>
      <p>
        Per la candidatura ci servono almeno un recapito e la tua figura professionale: senza, non possiamo valutarla né ricontattarti. Il resto è
        facoltativo.
      </p>

      <h2>5. A chi comunichiamo i dati</h2>
      <ul>
        <li>Persone autorizzate da {SITE.name} e tenute alla riservatezza.</li>
        <li>Il fornitore della casella email di {SITE.name} e il fornitore di hosting del sito, come responsabili del trattamento (art. 28 GDPR).</li>
        <li>
          <strong>WhatsApp</strong> (WhatsApp Ireland Ltd., gruppo Meta), solo se scegli di scriverci lì: per quel canale è titolare autonomo e applica la propria
          informativa.
        </li>
        <li>Autorità e soggetti pubblici, quando lo prevede la legge.</li>
      </ul>
      <p>I dati non vengono diffusi.</p>

      <h2>6. Trasferimenti fuori dall’Unione europea</h2>
      <p>
        Alcuni fornitori (per esempio il gruppo Meta per WhatsApp, o il fornitore della posta) possono trattare i dati anche fuori dall’Unione europea. In questi
        casi il trasferimento avviene solo con le garanzie previste dagli artt. 45 e 46 GDPR: decisione di adeguatezza (come l’EU-U.S. Data Privacy Framework
        per le società aderenti) oppure clausole contrattuali standard. Puoi chiederci una copia delle garanzie adottate: <Contacts />.
      </p>

      <h2>7. Per quanto tempo conserviamo i dati</h2>
      <ul>
        <li>Candidature: fino a 24 mesi dall’invio, poi le cancelliamo. Se vuoi, puoi chiederne la cancellazione prima.</li>
        <li>Richieste di trasporto: per il tempo necessario al servizio e, per i documenti fiscali, per i 10 anni previsti dalla legge.</li>
        <li>Dati di navigazione: per il tempo stabilito dal fornitore di hosting per la sicurezza, di norma pochi giorni o settimane.</li>
      </ul>

      <h2>8. I tuoi diritti</h2>
      <p>
        Puoi chiedere in qualsiasi momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al
        trattamento basato sul legittimo interesse (articoli dal 15 al 22 del GDPR). Scrivici o chiamaci: <Contacts />. Rispondiamo entro un mese.
      </p>
      <p>
        Se ritieni che il trattamento violi il GDPR, puoi proporre reclamo al Garante per la protezione dei dati personali (
        <a href="https://www.garanteprivacy.it" rel="noopener" target="_blank">
          garanteprivacy.it
        </a>
        ).
      </p>

      <h2>9. Cookie</h2>
      <p>
        Questo sito non usa cookie di profilazione né di statistica. Tutti i dettagli sono nella <a href={withBase('/cookie')}>cookie policy</a>.
      </p>

      <h2>10. Modifiche</h2>
      <p>Se cambiamo il modo in cui trattiamo i dati, aggiorniamo questa pagina e la data in alto.</p>
    </LegalPage>
  );
}

export function Cookie() {
  return (
    <LegalPage label="Cookie" title="Cookie policy">
      <p>
        I cookie sono piccoli file che un sito può salvare nel browser; strumenti simili sono, per esempio, la memoria locale del browser (localStorage). Questa
        pagina spiega quali usa questo sito, secondo l’art. 122 del Codice privacy e le linee guida del Garante del 10 giugno 2021.
      </p>

      <h2>In breve</h2>
      <ul>
        <li>Nessun cookie di profilazione o di marketing.</li>
        <li>Nessuno strumento di statistica (niente Google Analytics o simili).</li>
        <li>Nessun contenuto di terze parti caricato all’apertura delle pagine: font e immagini arrivano dal sito stesso.</li>
      </ul>

      <h2>Strumenti tecnici che usiamo</h2>
      <p>
        Una sola voce nella memoria locale del browser, <code>{COOKIE_NOTICE_KEY}</code>, che ricorda che hai chiuso l’avviso sui cookie, così non te lo
        mostriamo a ogni pagina. Non contiene dati personali, non viene inviata a nessuno e resta finché non la cancelli dal browser.
      </p>
      <p>
        Il fornitore di hosting può usare strumenti tecnici per la sicurezza del sito (per esempio contro gli attacchi informatici). Sono tutti strumenti tecnici:
        per legge non richiedono il tuo consenso, ma solo questa informazione. Per questo non ti chiediamo di accettare o rifiutare nulla.
      </p>

      <h2>La candidatura</h2>
      <p>
        Il sito non raccoglie dati per la candidatura: i bottoni «Candidati su WhatsApp» e «Candidati via email» aprono WhatsApp o il tuo programma di posta
        con il messaggio già scritto, e sei tu a spedirlo. Il bottone «Copia l’indirizzo email» copia l’indirizzo negli appunti del tuo dispositivo e non salva
        nulla. I dettagli sono nell’<a href={withBase('/privacy')}>informativa privacy</a>.
      </p>

      <h2>WhatsApp e telefono</h2>
      <p>
        I pulsanti «Chiama» e «WhatsApp» sono semplici collegamenti: finché non li premi, il sito non contatta questi servizi. Se apri WhatsApp, valgono le regole
        su cookie e dati di WhatsApp.
      </p>

      <h2>Come cancellare i dati dal browser</h2>
      <p>
        Puoi cancellare cookie e memoria locale dalle impostazioni del browser (di solito alla voce «Privacy» o «Cronologia»). Il sito continuerà a funzionare:
        vedrai di nuovo l’avviso sui cookie.
      </p>

      <h2>Se cambia qualcosa</h2>
      <p>
        Se in futuro aggiungeremo strumenti di statistica o di marketing, li attiveremo solo dopo il tuo consenso, con un banner che ti permetterà di accettarli o
        rifiutarli, e aggiorneremo questa pagina.
      </p>
    </LegalPage>
  );
}
