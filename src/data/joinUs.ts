/**
 * Lavora con noi (cliente, 14/11/2026): infermieri, OSS, badanti, liberi professionisti dell'assistenza, volontari
 * (anche senza esperienza) e autisti. Candidatura solo via WhatsApp o email, nessun modulo.
 * Compensi e condizioni economiche NON si scrivono: verranno definiti dopo (DA-COMPLETARE.md).
 */
export interface Role {
  id: string;
  /** sulla pillola */
  label: string;
  /** nel messaggio: "vorrei collaborare con Soccorso Azzurra come …" (vuoto: messaggio generico) */
  as?: string;
}

export const ROLES: Role[] = [
  { id: 'infermiere', label: 'Infermiere', as: 'infermiere' },
  { id: 'oss', label: 'OSS', as: 'OSS' },
  { id: 'soccorritore', label: 'Soccorritore', as: 'soccorritore' },
  { id: 'badante', label: 'Badante', as: 'badante' },
  { id: 'autista', label: 'Autista', as: 'autista' },
  { id: 'volontario', label: 'Volontario', as: 'volontario' },
  { id: 'altro', label: 'Altro' },
];

export const JOIN = {
  lead: 'Se sei infermiere, OSS, soccorritore, autista, badante o anche semplicemente volontario, c’è posto per te. Scrivici su WhatsApp o per email: per fare il volontario non serve esperienza.',
  who: [
    'Infermieri',
    'Operatori socio-sanitari (OSS)',
    'Soccorritori',
    'Badanti',
    'Liberi professionisti dell’assistenza',
    'Autisti',
    'Volontari, anche senza esperienza',
  ],
  steps: [
    { title: 'Ci scrivi', text: 'Scegli la tua figura e mandaci il messaggio su WhatsApp o per email. È già scritto, lo completi tu.' },
    { title: 'Ci sentiamo', text: 'Ti richiamiamo per conoscerci e capire quando e dove puoi lavorare.' },
    { title: 'Ti chiamiamo quando serve', text: 'Quando c’è bisogno della tua figura nella tua zona, ti contattiamo noi.' },
  ],
  /** "Cosa scriverci" */
  guide: ['Come ti chiami', 'In che zona sei disponibile', 'Giorni e orari', 'La tua esperienza (per i volontari va bene anche nessuna)'],
} as const;

/** Messaggio precompilato per WhatsApp e per l'email, in base alla figura scelta */
export function applicationText(role?: Role) {
  const first = role?.as
    ? `Buongiorno, mi chiamo ... e vorrei collaborare con Soccorso Azzurra come ${role.as}.`
    : 'Buongiorno, mi chiamo ... e vorrei collaborare con Soccorso Azzurra. Mi occupo di ...';
  const exp = role?.id === 'volontario' ? 'Esperienza: ... (anche nessuna)' : 'Esperienza: ...';
  return [first, 'Sono disponibile a ... nei giorni ..., in questi orari: ...', exp].join('\n');
}
