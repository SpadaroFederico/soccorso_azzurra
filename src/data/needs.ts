/**
 * "Scegli il tuo servizio" (Figma 1:49): quattro servizi principali a scheda, cinque altri servizi a pillola,
 * un solo pannello con foto, sottotitolo, titolo e descrizione del servizio scelto.
 * Etichette e sottotitoli come nel Figma; le descrizioni vengono dalle definizioni del cliente (services.ts, care.ts).
 */
import { AIDS_ASK, AIDS_TEXT, CARE } from './care';
import { DIALISI, DIMISSIONI, ITALIA_ESTERO, RICOVERI, TRASFERIMENTI } from './services';

export type NeedId = 'dimissioni' | 'ricoveri' | 'trasferimenti' | 'italia-estero' | 'dialisi' | 'eventi' | 'accompagnamenti' | 'assistenza' | 'ausili';

export interface Need {
  id: NeedId;
  /** nome sulla scheda o sulla pillola */
  label: string;
  /** sottotitolo sulla scheda e sopra il titolo del pannello */
  sub: string;
  /** titolo del pannello */
  title: string;
  text: string;
  /** didascalia del segnaposto foto */
  photo: string;
  path: string;
  linkLabel: string;
}

const care = (id: (typeof CARE)[number]['id']) => CARE.find((c) => c.id === id)!;

export const MAIN_NEEDS: Need[] = [
  {
    id: 'dimissioni',
    label: 'Dimissioni',
    sub: 'Dalla struttura a casa',
    title: 'Dimissioni',
    text: DIMISSIONI.short,
    photo: 'Foto dimissioni',
    path: DIMISSIONI.path,
    linkLabel: 'Tutto sulle dimissioni',
  },
  {
    id: 'ricoveri',
    label: 'Ricoveri',
    sub: 'Da casa alla struttura',
    title: 'Ricoveri',
    text: RICOVERI.short,
    photo: 'Foto ricoveri',
    path: RICOVERI.path,
    linkLabel: 'Tutto sui ricoveri',
  },
  {
    id: 'trasferimenti',
    label: 'Trasferimenti',
    sub: 'Da struttura a struttura',
    title: 'Trasferimenti',
    text: TRASFERIMENTI.short,
    photo: 'Foto trasferimenti',
    path: TRASFERIMENTI.path,
    linkLabel: 'Tutto sui trasferimenti',
  },
  {
    id: 'italia-estero',
    label: 'Italia ed estero',
    sub: 'Lunghe distanze',
    title: 'Italia ed estero',
    text: ITALIA_ESTERO.short,
    photo: 'Foto Italia ed estero',
    path: '/trasporti-ambulanza-italia-estero',
    linkLabel: 'Tutto sui viaggi lunghi',
  },
];

export const OTHER_NEEDS: Need[] = [
  {
    id: 'dialisi',
    label: 'Servizio dialisi',
    sub: DIALISI.kind,
    title: 'Servizio dialisi',
    text: DIALISI.short,
    photo: 'Foto dialisi',
    path: DIALISI.path,
    linkLabel: 'Tutto sul trasporto dializzati',
  },
  {
    id: 'eventi',
    label: 'Manifestazioni ed eventi',
    sub: care('eventi').kind,
    title: 'Manifestazioni ed eventi',
    text: care('eventi').text,
    photo: 'Foto eventi',
    path: '/servizi-e-assistenza',
    linkLabel: 'Tutti i servizi di assistenza',
  },
  {
    id: 'accompagnamenti',
    label: 'Accompagnamenti in auto',
    sub: care('accompagnamenti').kind,
    title: 'Accompagnamenti in auto',
    text: care('accompagnamenti').text,
    photo: 'Foto accompagnamenti',
    path: '/servizi-e-assistenza',
    linkLabel: 'Tutti i servizi di assistenza',
  },
  {
    id: 'assistenza',
    label: 'Infermieri, OSS e badanti',
    sub: care('assistenza').kind,
    title: 'Infermieri, OSS e badanti',
    text: care('assistenza').text,
    photo: 'Foto assistenza',
    path: '/servizi-e-assistenza',
    linkLabel: 'Tutti i servizi di assistenza',
  },
  {
    id: 'ausili',
    label: 'Fornitura farmasanitari',
    sub: 'In prestito',
    title: 'Fornitura farmasanitari',
    text: `${AIDS_TEXT} ${AIDS_ASK}`,
    photo: 'Foto farmasanitari',
    path: '/servizi-e-assistenza',
    linkLabel: 'Tutti i servizi di assistenza',
  },
];

export const NEEDS = [...MAIN_NEEDS, ...OTHER_NEEDS];
