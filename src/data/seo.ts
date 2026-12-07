/**
 * Rotte e metadati. title ≤ 60, description ≤ 155, entrambi unici (controllati da prerender e qa-checks).
 * Parola chiave principale per pagina: SEO.md.
 */
export type PageKey =
  | 'home'
  | 'foto'
  | 'dimissioni'
  | 'ricoveri'
  | 'trasferimenti'
  | 'italia-estero'
  | 'dialisi'
  | 'servizi'
  | 'lavora'
  | 'privacy'
  | 'cookie';

export interface PageMeta {
  key: PageKey;
  path: string;
  /** etichetta breve per breadcrumb */
  label: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const PAGES: PageMeta[] = [
  {
    key: 'home',
    path: '/',
    label: 'Home',
    title: 'Ambulanza privata Taranto e Grottaglie | Soccorso Azzurra',
    description:
      'Ambulanza privata a Grottaglie dal 2006: dimissioni, ricoveri, trasferimenti tra ospedali e trasporto in ambulanza in tutta Italia ed estero, 24/7.',
  },
  {
    key: 'foto',
    path: '/foto',
    label: 'Foto',
    title: 'Foto dei mezzi e del lavoro | Soccorso Azzurra',
    description: 'Le foto di Soccorso Azzurra: le ambulanze, l’equipaggio e il lavoro di tutti i giorni, a partire dalla sede di Grottaglie.',
  },
  {
    key: 'dimissioni',
    path: '/dimissioni-ospedaliere',
    label: 'Dimissioni',
    title: 'Dimissioni ospedaliere in ambulanza a Taranto 24/7',
    description:
      'Rientro a casa dall’ospedale in ambulanza, in barella o in carrozzina: prendiamo il paziente in reparto e lo portiamo fino a casa. Attivi 24 ore su 24.',
  },
  {
    key: 'ricoveri',
    path: '/ricoveri-in-ospedale',
    label: 'Ricoveri',
    title: 'Ambulanza per ricovero in ospedale 24/7 | Soccorso Azzurra',
    description:
      'Trasporto da casa all’ospedale per il ricovero, in barella e con l’equipaggio a bordo. Servizio privato su prenotazione: per le emergenze chiama il 112.',
  },
  {
    key: 'trasferimenti',
    path: '/trasferimenti-tra-ospedali',
    label: 'Trasferimenti',
    title: 'Trasferimento in ambulanza tra ospedali | Taranto',
    description:
      'Trasferimenti in ambulanza tra ospedali, cliniche e RSA, in Puglia e fuori regione, con l’equipaggio a bordo. Attivi 24 ore su 24: 388 862 7261.',
  },
  {
    key: 'italia-estero',
    path: '/trasporti-ambulanza-italia-estero',
    label: 'Italia ed estero',
    title: 'Trasporto in ambulanza in tutta Italia ed estero 24/7',
    description:
      'Trasporto in ambulanza in tutta Italia ed estero, da un ospedale all’altro, con l’equipaggio a bordo per tutto il viaggio. Partenza da Grottaglie.',
  },
  {
    key: 'dialisi',
    path: '/trasporto-dializzati',
    label: 'Trasporto dializzati',
    title: 'Trasporto dializzati in ambulanza | Soccorso Azzurra',
    description:
      'Trasporto pazienti in dialisi da casa al centro e ritorno, stesso orario ogni settimana. Con sede a Grottaglie, in provincia di Taranto e in Puglia.',
  },
  {
    key: 'servizi',
    path: '/servizi-e-assistenza',
    label: 'Servizi e assistenza',
    title: 'Infermieri, OSS e badanti a domicilio a Taranto',
    description:
      'Infermieri, OSS e badanti a casa, accompagnamenti in auto a visite ed esami, assistenza agli eventi e farmasanitari in prestito.',
  },
  {
    key: 'lavora',
    path: '/lavora-con-noi',
    label: 'Lavora con noi',
    title: 'Lavoro per infermieri, OSS, autisti e volontari a Taranto',
    description:
      'Cerchiamo infermieri, OSS, badanti, autisti e volontari, anche senza esperienza. Candidati su WhatsApp o via email, il messaggio è già pronto.',
  },
  {
    key: 'privacy',
    path: '/privacy',
    label: 'Privacy',
    title: 'Informativa privacy | Soccorso Azzurra',
    description: 'Come Soccorso Azzurra tratta i dati personali di chi chiama, scrive su WhatsApp o invia una candidatura, e come esercitare i propri diritti.',
  },
  {
    key: 'cookie',
    path: '/cookie',
    label: 'Cookie',
    title: 'Cookie policy | Soccorso Azzurra',
    description: 'Il sito di Soccorso Azzurra non usa cookie di profilazione né statistiche: qui trovi i soli dati tecnici salvati nel browser e come cancellarli.',
    noindex: true,
  },
];

export const pageByPath = (path: string) => PAGES.find((p) => p.path === path);
export const pageByKey = (key: PageKey) => PAGES.find((p) => p.key === key)!;
