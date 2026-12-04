/**
 * Igiene e prenotazione: fatti dichiarati dal cliente (14/11/2026, RESEARCH.md §1), scritti come li direbbe l'operatore.
 */
export const HYGIENE = {
  title: 'Lenzuola nuove e vano pulito per ogni paziente',
  quote: 'Chi sale sulla nostra ambulanza è il primo a usare lenzuola e coperture, e anche l’ultimo.',
  points: [
    { icon: 'lenzuola', title: 'Lenzuola monouso in TNT', text: 'Le usiamo una volta e poi le buttiamo. Da noi non ci sono lenzuola lavate e riusate.' },
    { icon: 'sanificato', title: 'Vano sanitario sanificato', text: 'Dopo ogni paziente sanifichiamo il vano sanitario, prima di ripartire.' },
  ],
  /** cliente, 17/11/2026 (storia in evidenza su Instagram con il cartello GD90); logo ufficiale da golmar.com */
  products: 'Attrezzature, vani e ambienti trattati solo con prodotti Golmar.',
} as const;

export const CALL_INFO = {
  title: 'Cosa ci serve sapere quando chiami',
  lead: 'Per prenotare non servono documenti. Dicci di cosa ha bisogno il paziente, così mandiamo il mezzo e l’equipaggio giusti.',
  intro: 'Dicci se:',
  items: [
    'serve l’ossigeno durante il viaggio',
    'l’ascensore è rotto o non c’è, e il paziente va portato giù per le scale',
    'il paziente ha difficoltà motorie',
    'serve altro personale specifico a bordo',
  ],
  pickup: 'Poi i dettagli del ritiro: reparto o indirizzo, piano, come si entra e a che ora è prevista la dimissione.',
} as const;
