import { withBase } from '../lib/url';
/**
 * Dati pubblici di Soccorso Azzurra.
 * Regola: qui entra solo ciò che è "Dal cliente" o "Verificato" in RESEARCH.md.
 * I segnaposto [DA FORNIRE] sono elencati in DA-COMPLETARE.md.
 * Mai sul sito: nomi del titolare o dei collaboratori, partner, compensi, convenzioni non documentate.
 */
export const SITE = {
  name: 'Soccorso Azzurra',
  descriptor: 'Ambulanza privata',
  city: 'Grottaglie',
  province: 'TA',
  postalCode: '74023',
  area: 'provincia di Taranto, Puglia, tutta Italia ed estero',
  /** email fornita dal cliente il 14/11/2026: si mostra così com'è, senza il nome della persona */
  email: 'paolotilli98@gmail.com',
  phone: {
    display: '388 862 7261',
    intl: '+39 388 862 7261',
    href: 'tel:+393888627261',
  },
  whatsapp: {
    number: '393888627261',
    text: 'Buongiorno, vorrei informazioni per un trasporto in ambulanza.',
  },
  hours: '24 ore su 24, 7 giorni su 7',
  emergency: 'Per le emergenze sanitarie chiama il 112.',
  /** Dominio definitivo (Aruba, hosting Cloudflare Pages). In build si può sovrascrivere con SITE_URL. */
  defaultUrl: 'https://soccorsoazzurra.it',
  legal: {
    indirizzo: '[DA FORNIRE: via e numero civico]',
    autorizzazione: '[DA FORNIRE: estremi autorizzazione sanitaria regionale]',
  },
} as const;

/** Il valore, o undefined se è ancora un segnaposto [DA FORNIRE]: i segnaposto non si pubblicano (né a schermo né nel JSON-LD) */
export const known = (v: string) => (v.startsWith('[DA') ? undefined : v);

/**
 * Candidature solo via WhatsApp o email (cliente, 14/11/2026): il sito compone il messaggio e lo apre in WhatsApp
 * o nel programma di posta. Nessun modulo, nessun dato salvato, nessun cookie.
 */
export const APPLY_EMAIL = SITE.email;

export const APPLY_SUBJECT = 'Candidatura per collaborare con Soccorso Azzurra';

export const mailtoHref = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsappHref = (text: string = SITE.whatsapp.text) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;

/** Elenco servizi del footer (leggero: non importa i dati completi dei servizi) */
export const FOOTER_SERVICES = [
  { href: withBase('/dimissioni-ospedaliere'), label: 'Dimissioni' },
  { href: withBase('/ricoveri-in-ospedale'), label: 'Ricoveri' },
  { href: withBase('/trasferimenti-tra-ospedali'), label: 'Trasferimenti tra strutture' },
  { href: withBase('/trasporti-ambulanza-italia-estero'), label: 'Trasporti in Italia e all’estero' },
  { href: withBase('/trasporto-dializzati'), label: 'Trasporto dializzati' },
  { href: withBase('/servizi-e-assistenza'), label: 'Infermieri, OSS, badanti e farmasanitari' },
] as const;

export const NAV = [
  { href: withBase('/dimissioni-ospedaliere'), label: 'Dimissioni' },
  { href: withBase('/ricoveri-in-ospedale'), label: 'Ricoveri' },
  { href: withBase('/trasferimenti-tra-ospedali'), label: 'Trasferimenti' },
  { href: withBase('/trasporti-ambulanza-italia-estero'), label: 'Italia ed estero' },
  { href: withBase('/servizi-e-assistenza'), label: 'Altri servizi' },
  { href: withBase('/lavora-con-noi'), label: 'Lavora con noi' },
] as const;
