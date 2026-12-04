/**
 * FAQ della home. Rispondono a cose che la home non dice già altrove (prenotazione e documenti stanno in
 * "Cosa ci serve sapere quando chiami", l'area in "Dove operiamo").
 */
import type { Faq } from './types';

export const HOME_FAQS: Faq[] = [
  {
    q: 'Siete un servizio di emergenza?',
    a: 'No. Facciamo trasporti su prenotazione: dimissioni, ricoveri già decisi, trasferimenti, dialisi. Non sostituiamo il 118: per un’emergenza sanitaria chiama subito il 112.',
  },
  {
    q: 'Come prenoto un trasporto?',
    a: 'Chiamaci al 388 862 7261 o scrivici su WhatsApp, a qualsiasi ora. Ci servono partenza, arrivo, orario e come si muove il paziente: in barella, in carrozzina o seduto.',
  },
  {
    q: 'Con quanto preavviso devo chiamare?',
    a: 'Prima ci avvisi, più è facile avere l’orario che vuoi. Per una dimissione chiamaci appena il reparto ti dice il giorno, anche se l’ora non è sicura: riusciamo a organizzarci anche all’ultimo.',
  },
  {
    q: 'Un familiare può viaggiare con il paziente?',
    a: 'Di solito sì, un familiare può salire a bordo e restare con lui per tutto il viaggio. Diccelo quando prenoti.',
  },
  {
    q: 'Portate pazienti anche fuori dalla Puglia o all’estero?',
    a: 'Sì. Partiamo da Grottaglie e facciamo trasferimenti in tutta Italia e all’estero, con l’equipaggio a bordo per tutto il viaggio.',
  },
];
