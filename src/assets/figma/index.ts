/**
 * Asset scaricati dal file Figma "Untitled" (nodo 1:2). Non modificarli: si usano così come sono,
 * come <img> (colore fisso del design) o come maschera CSS (MaskIcon) quando il colore cambia con lo stato.
 * Quelli sopra la piega sono importati con ?inline (data URI): nessuna richiesta, l'LCP non aspetta la rete.
 * Il logo del Figma coincide con public/img/logo-badge*: si usa il componente Logo.
 */
import alert from './alert.svg?inline';
import arrow from './arrow.svg';
import chevron from './chevron.svg';
import ecg from './ecg.svg?inline';
import g247 from './g-247.svg';
import gLenzuola from './g-lenzuola.svg';
import gPersonale from './g-personale.svg';
import gSanificato from './g-sanificato.svg';
import phone from './phone.svg?inline';
import photo from './photo.svg';
import pillAccompagnamenti from './pill-accompagnamenti.svg';
import pillAssistenza from './pill-assistenza.svg';
import pillAusili from './pill-ausili.svg';
import pillDialisi from './pill-dialisi.svg';
import pillEventi from './pill-eventi.svg';
import pin from './pin.svg';
import tabDimissioni from './tab-dimissioni.svg';
import tabItaliaEstero from './tab-italia-estero.svg';
import tabRicoveri from './tab-ricoveri.svg';
import tabTrasferimenti from './tab-trasferimenti.svg';
import wave from './wave.svg?inline';
import whatsapp from './whatsapp.svg?inline';

export const FIG = {
  alert,
  arrow,
  chevron,
  ecg,
  phone,
  photo,
  pin,
  wave,
  whatsapp,
  guarantees: { lenzuola: gLenzuola, sanificato: gSanificato, personale: gPersonale, h24: g247 },
  needs: {
    dimissioni: tabDimissioni,
    ricoveri: tabRicoveri,
    trasferimenti: tabTrasferimenti,
    'italia-estero': tabItaliaEstero,
    dialisi: pillDialisi,
    eventi: pillEventi,
    accompagnamenti: pillAccompagnamenti,
    assistenza: pillAssistenza,
    ausili: pillAusili,
  },
} as const;
