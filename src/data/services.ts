/**
 * I servizi di trasporto. I quattro ★ (dimissioni, ricoveri, trasferimenti, Italia/estero) sono la priorità
 * commerciale: stanno in testa agli elenchi e nei title.
 * Le definizioni sono quelle del cliente (brief): non cambiarne il significato. Prezzi e rimborsi non si citano.
 * Per prenotare non servono documenti (cliente, 14/11/2026): "prepare" è ciò che conviene portare con il paziente.
 */
import type { ServiceData } from './types';

const H24 = '24 ore su 24, 7 giorni su 7';
const CREW = 'Il nostro equipaggio';

export const DIMISSIONI: ServiceData = {
  id: 'dimissioni',
  path: '/dimissioni-ospedaliere',
  name: 'Dimissioni',
  kind: 'Dalla struttura a casa',
  short:
    'Il paziente è stato dimesso ma la famiglia non può riportarlo a casa: non cammina, è allettato o non c’è nessuno libero. Lo andiamo a prendere in reparto e lo accompagniamo fino a casa.',
  h1: ['Dimissioni in ambulanza,', 'fino a casa'],
  lead: 'Quando il paziente viene dimesso e la famiglia non può riportarlo a casa, lo andiamo a prendere in reparto e lo accompagniamo noi, in barella o in carrozzina.',
  route: { from: 'Reparto', to: 'Casa' },
  meta: [
    ['Mezzo', 'Ambulanza, con barella o carrozzina'],
    ['Chi viene', CREW],
    ['Quando', H24],
    ['Dove', 'Da qualsiasi struttura, anche fuori regione'],
  ],
  steps: ['Ci chiami appena sai il giorno', 'Fissiamo orario e mezzo', 'Lo riportiamo a casa'],
  stepsText: [
    'Ci dici il reparto, l’orario previsto della dimissione, l’indirizzo di casa e come si muove il paziente.',
    'Barella se deve restare sdraiato, carrozzina se riesce a stare seduto. Ti confermiamo l’orario.',
    'Lo prendiamo in reparto e lo portiamo fino in casa, anche se c’è da fare le scale.',
  ],
  prepare: [
    'Lettera di dimissione e referti',
    'Farmaci e indicazioni per la terapia dei primi giorni',
    'Occhiali, apparecchio acustico, protesi ed effetti personali',
    'Le chiavi di casa, se ad aspettarlo non c’è nessuno',
  ],
  sections: [
    {
      h2: 'Rientro a casa dalla struttura in ambulanza',
      body: [
        'La dimissione spesso arriva con un giorno di preavviso, a volte meno. Se il paziente è anziano, allettato o appena operato, in macchina non ci sta. E a volte non c’è proprio nessuno che possa andare.',
        'Veniamo noi in reparto, lo sistemiamo sul mezzo e lo accompagniamo fino a casa.',
      ],
    },
    {
      h2: 'Trasporto in barella o in carrozzina',
      body: [
        'La barella serve a chi deve restare sdraiato: allettati, persone appena operate, chi ha dolore. La carrozzina va bene per chi sta seduto ma non cammina. Se non sai quale serve, chiedilo in reparto oppure raccontaci come sta: lo capiamo insieme.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Con quanto preavviso devo chiamare per una dimissione?',
      a: 'Appena il reparto ti dice il giorno, anche se l’ora non è ancora sicura. Rispondiamo giorno e notte, quindi riusciamo a organizzarci anche con poco preavviso.',
    },
    {
      q: 'Un familiare può salire in ambulanza con il paziente?',
      a: 'Di solito sì. Diccelo quando prenoti.',
    },
  ],
  whatsappText: 'Buongiorno, vorrei organizzare un trasporto in ambulanza per una dimissione.',
  schema: {
    name: 'Dimissioni ospedaliere in ambulanza',
    serviceType: 'Trasporto sanitario per dimissione ospedaliera',
    description: 'Rientro a casa dalla struttura sanitaria in barella o in carrozzina, in provincia di Taranto, in Puglia e fuori regione.',
  },
};

export const RICOVERI: ServiceData = {
  id: 'ricoveri',
  path: '/ricoveri-in-ospedale',
  name: 'Ricoveri',
  kind: 'Da casa alla struttura',
  short: 'Il paziente sta male e va ricoverato: lo portiamo noi nella struttura, all’orario che concordiamo. Per un’emergenza sanitaria si chiama il 112.',
  h1: ['Ambulanza per il ricovero', 'in struttura'],
  lead: 'Quando il paziente deve essere ricoverato e in auto non può andare, lo portiamo noi da casa alla struttura, in barella e con l’equipaggio a bordo.',
  route: { from: 'Casa', to: 'Struttura' },
  meta: [
    ['Mezzo', 'Ambulanza con barella'],
    ['Chi viene', CREW],
    ['Quando', H24],
    ['Dove', 'La struttura in cui è previsto il ricovero'],
  ],
  steps: ['Ci chiami e ci racconti la situazione', 'Fissiamo orario e reparto', 'Lo accompagniamo al ricovero'],
  stepsText: [
    'Chi va ricoverato, dove si trova, in quale struttura o reparto lo aspettano.',
    'Ti diciamo a che ora arriviamo.',
    'Lo sistemiamo in barella e lo portiamo fino all’accettazione o in reparto.',
  ],
  prepare: [
    'L’impegnativa o la richiesta di ricovero, se c’è',
    'Documento d’identità e tessera sanitaria, che servono per il ricovero',
    'L’elenco dei farmaci che prende e i referti recenti',
    'Una borsa con pigiama, ciabatte e il necessario per lavarsi',
  ],
  notice:
    'Questo è un trasporto organizzato. Se la persona ha un malore improvviso, fa fatica a respirare, ha dolore al petto o perde conoscenza, non aspettare: chiama il 112.',
  sections: [
    {
      h2: 'Trasporto nella struttura per il ricovero',
      body: [
        'Ci sono ricoveri decisi dal medico e attesi da giorni, e ricoveri che diventano necessari perché il paziente a casa peggiora. In tutti e due i casi, se in auto non può andare, lo portiamo noi in barella.',
        'Siamo un servizio privato e su prenotazione. Quando c’è un’emergenza si chiama il 112.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Che differenza c’è tra voi e il 112?',
      a: 'Il 112 è il numero unico per le emergenze e si chiama quando c’è un pericolo immediato. Noi facciamo trasporti organizzati, come un ricovero già deciso o un paziente che nella struttura non ci può andare in macchina.',
    },
    {
      q: 'Posso accompagnare il paziente?',
      a: 'Di solito sì, un familiare può salire a bordo. Diccelo quando chiami.',
    },
  ],
  whatsappText: 'Buongiorno, vorrei organizzare un trasporto in ambulanza per un ricovero.',
  schema: {
    name: 'Trasporto in ambulanza per ricovero',
    serviceType: 'Trasporto sanitario programmato per ricovero',
    description: 'Trasporto da casa alla struttura sanitaria per il ricovero, in barella, in provincia di Taranto, in Puglia e fuori regione.',
  },
};

export const TRASFERIMENTI: ServiceData = {
  id: 'trasferimenti',
  path: '/trasferimenti-tra-ospedali',
  name: 'Trasferimenti',
  kind: 'Da struttura a struttura',
  short: 'Il paziente deve passare da una struttura a un’altra, per esempio una clinica o una RSA. Lo trasferiamo noi, con l’equipaggio a bordo.',
  h1: ['Trasferimento in ambulanza', 'tra strutture'],
  lead: 'Il paziente deve passare da una struttura a un’altra, per esempio una clinica o una RSA. Lo trasferiamo in ambulanza e l’equipaggio resta con lui dalla partenza all’arrivo.',
  route: { from: 'Struttura', to: 'Clinica o RSA' },
  meta: [
    ['Mezzo', 'Ambulanza, con barella o carrozzina'],
    ['Chi viene', CREW],
    ['Quando', H24],
    ['Dove', 'Strutture sanitarie, cliniche e RSA, in Puglia e fuori regione'],
  ],
  steps: ['Ci dici partenza, arrivo e orario', 'Sistemiamo i dettagli', 'Lo portiamo fino al reparto'],
  stepsText: [
    'Da quale struttura parte, dove deve arrivare, a che ora lo aspettano.',
    'Il mezzo, l’orario, chi viaggia con lui.',
    'Lo prendiamo alla partenza e lo lasciamo solo quando è nel reparto di arrivo.',
  ],
  prepare: [
    'La lettera o la richiesta di trasferimento',
    'Cartella clinica, referti e terapia in corso',
    'Documento d’identità e tessera sanitaria',
    'Il numero del reparto di arrivo',
  ],
  sections: [
    {
      h2: 'Trasferimento tra struttura, clinica e RSA',
      body: [
        'Un intervento in un’altra struttura, la riabilitazione in clinica, l’ingresso in RSA o il rientro: sono trasferimenti tra due strutture, e spesso l’orario di arrivo è stretto.',
        'Li facciamo in tutta la Puglia e fuori regione, anche di notte e nei festivi.',
      ],
    },
    {
      h2: 'Come viaggia il paziente durante il trasferimento',
      body: [
        'In barella se è allettato o non può stare seduto, in carrozzina se sta seduto ma non cammina. Quando chiami ci dici come sta e decidiamo insieme il mezzo giusto.',
        'Lo prendiamo nel reparto di partenza e lo lasciamo solo quando è nel reparto della struttura di arrivo, insieme ai documenti che ci consegnano alla partenza.',
        'Se il trasferimento è lungo, in un’altra regione o all’estero, l’equipaggio resta con lui per tutto il viaggio.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Fate trasferimenti anche di notte o nei festivi?',
      a: 'Sì, siamo attivi 24 ore su 24, tutti i giorni.',
    },
    {
      q: 'Chi si accorda con la struttura di arrivo?',
      a: 'Di solito la famiglia o il reparto di partenza. Se preferisci, dacci il numero del reparto di arrivo e lo chiamiamo noi.',
    },
    {
      q: 'Un familiare può viaggiare con il paziente durante il trasferimento?',
      a: 'Di solito sì, un familiare può salire a bordo e restare con lui fino alla struttura di arrivo. Diccelo quando prenoti.',
    },
    {
      q: 'Fate trasferimenti verso strutture di altre regioni?',
      a: 'Sì. Partiamo da Grottaglie e portiamo il paziente in qualsiasi regione d’Italia e anche all’estero.',
    },
  ],
  whatsappText: 'Buongiorno, vorrei organizzare un trasferimento in ambulanza tra due strutture.',
  schema: {
    name: 'Trasferimenti in ambulanza tra strutture sanitarie',
    serviceType: 'Trasporto sanitario tra strutture',
    description: 'Trasferimenti in ambulanza tra strutture sanitarie, cliniche e RSA, in Puglia e fuori regione.',
  },
};

export const ITALIA_ESTERO: ServiceData = {
  id: 'italia-estero',
  path: '/trasporti-ambulanza-italia-estero',
  name: 'Italia ed estero',
  kind: 'Lunghe distanze',
  short: 'Trasferimenti da una struttura a un’altra in qualsiasi regione d’Italia o all’estero. L’equipaggio resta con il paziente per tutto il viaggio.',
  h1: ['Trasporto in ambulanza', 'in Italia e all’estero'],
  lead: 'Portiamo il paziente da una struttura a un’altra in qualsiasi regione d’Italia o all’estero, con l’equipaggio a bordo per tutto il viaggio.',
  route: { from: 'Struttura', to: 'Italia o estero' },
  meta: [
    ['Mezzo', 'Ambulanza per lunghe distanze'],
    ['Chi viene', CREW],
    ['Quando', H24],
    ['Dove', 'Tutta Italia ed estero'],
  ],
  steps: ['Ci racconti il viaggio', 'Ti diciamo percorso e orari', 'Partiamo quando è tutto pronto'],
  stepsText: [
    'Struttura di partenza e di arrivo, la data che preferisci e come sta il paziente.',
    'Percorso, soste e orario di arrivo, prima che tu confermi.',
    'L’equipaggio resta con il paziente per tutto il tragitto, fino al reparto di arrivo.',
  ],
  prepare: [
    'Relazione medica aggiornata e terapia in corso',
    'Conferma della struttura di arrivo, con reparto e orario',
    'Documento d’identità e tessera sanitaria',
    'Per l’estero: un documento valido per l’espatrio e la tessera TEAM o una polizza sanitaria',
  ],
  sections: [
    {
      h2: 'Ambulanza per lunghe distanze',
      body: [
        'Un centro specializzato in un’altra regione, una riabilitazione lontano da casa, oppure la famiglia che vuole avere il paziente più vicino. Se non può viaggiare in treno o in auto, lo portiamo noi.',
      ],
    },
    {
      h2: 'Rimpatrio sanitario in ambulanza',
      body: [
        'Se un tuo familiare è ricoverato all’estero e può viaggiare via terra, andiamo a prenderlo e lo riportiamo in una struttura italiana. Facciamo anche il viaggio al contrario.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Fate trasporti fuori regione e all’estero?',
      a: 'Sì, da una struttura a un’altra in tutta Italia e all’estero.',
    },
  ],
  whatsappText: 'Buongiorno, vorrei informazioni per un trasporto in ambulanza a lunga distanza.',
  schema: {
    name: 'Trasporti in ambulanza in Italia e all’estero',
    serviceType: 'Trasferimento sanitario a lunga distanza e rimpatrio sanitario',
    description: 'Trasferimenti da una struttura a un’altra in tutta Italia e all’estero, con l’equipaggio a bordo.',
  },
};

export const DIALISI: ServiceData = {
  id: 'dialisi',
  path: '/trasporto-dializzati',
  name: 'Dialisi',
  kind: 'Trasporto programmato',
  short: 'Prendiamo il paziente a casa, lo portiamo al centro dialisi e lo riaccompagniamo a fine seduta. Stesso orario, ogni settimana.',
  h1: ['Trasporto dializzati', 'con andata e ritorno'],
  lead: 'Prendiamo il paziente a casa, lo portiamo al centro dialisi e a fine seduta lo riaccompagniamo a casa. Stesso orario, ogni settimana.',
  route: { from: 'Casa', to: 'Centro dialisi', roundTrip: true },
  meta: [
    ['Mezzo', 'Barella o carrozzina, secondo come sta il paziente'],
    ['Chi viene', CREW],
    ['Quando', 'A ogni seduta, con orari fissi'],
    ['Dove', 'Da casa al centro dialisi in cui è seguito'],
  ],
  steps: ['Ci dai il calendario delle sedute', 'Fissiamo andata e ritorno', 'Passiamo noi, ogni settimana'],
  stepsText: [
    'Giorni e orari delle sedute, indirizzo di casa e del centro dialisi.',
    'L’orario di partenza per arrivare puntuali e il ritorno a fine seduta.',
    'Se una seduta si sposta, avvisaci e cambiamo l’orario del trasporto.',
  ],
  prepare: ['Il calendario delle sedute', 'L’indirizzo del centro dialisi', 'Come si muove il paziente: in piedi con aiuto, in carrozzina o in barella'],
  sections: [
    {
      h2: 'Trasporto pazienti in dialisi, stesso orario ogni settimana',
      body: [
        'La dialisi si fa più volte a settimana, sempre agli stessi orari. Ci dai il calendario una volta e organizziamo tutti i viaggi, andata e ritorno.',
      ],
    },
    {
      h2: 'Dopo la seduta',
      body: ['A fine dialisi molti pazienti sono stanchi. Li aiutiamo a salire e li accompagniamo fino a casa, senza fretta.'],
    },
  ],
  faqs: [
    {
      q: 'Potete accompagnare il paziente a tutte le sedute della settimana?',
      a: 'Sì, con andata e ritorno a ogni seduta. Basta darci il calendario all’inizio.',
    },
    {
      q: 'Cosa succede se una seduta cambia giorno o orario?',
      a: 'Avvisaci appena lo sai e spostiamo il trasporto.',
    },
  ],
  whatsappText: 'Buongiorno, vorrei organizzare il trasporto per la dialisi.',
  schema: {
    name: 'Trasporto dializzati',
    serviceType: 'Trasporto sanitario programmato per pazienti in dialisi',
    description: 'Trasporto ricorrente da casa al centro dialisi e ritorno.',
  },
};

/** I quattro servizi ★, nell'ordine di priorità del cliente */
export const PRIORITY = [DIMISSIONI, RICOVERI, TRASFERIMENTI, ITALIA_ESTERO];
export const TRANSPORT_SERVICES = [...PRIORITY, DIALISI];
