/**
 * Recensioni pubblicate su Google (scheda "Soccorso Azzurra", Grottaglie), lette il 14/11/2026: 5,0 su 5 con 24 recensioni.
 * Testi copiati così come sono, senza i nomi di chi li ha scritti (richiesta del cliente). Dove una recensione nomina
 * una persona dello staff il passaggio è tagliato e il taglio è segnato con […]: il nome non si pubblica (CLAUDE.md).
 * Non si correggono, non si riassumono, non se ne aggiungono di inventate. Fonte e data in RESEARCH.md.
 */
export const GOOGLE_RATING = {
  score: '5,0',
  count: 24,
  /** la scheda su Google Maps */
  href: 'https://maps.google.com/?cid=1810805365838145787',
} as const;

export interface Review {
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    stars: 5,
    text: 'Hanno prelevato dall’abitazione e trasportato mia madre, persona invalida e allettata, in clinica per il ricovero senza nessun problema. Dove gli altri si sono rifiutati di effettuare l’intervento, loro con estrema disponibilità […] mi hanno risolto la problematica del trasporto.',
  },
  {
    stars: 5,
    text: 'Ho avuto personalmente bisogno del servizio ambulanza per una dimissione da ospedale a casa (1 piano), nonostante la mia situazione delicata post-operazione e le scale molto strette, i ragazzi sono stati professionali, puntuali e gentili.',
  },
  {
    stars: 5,
    text: '[…] il trasporto di mia nonna, che non poteva piegare la gamba ed è stata trasportata con la barella su per tre piani di scale con attenzione, cura ed empatia […] Servizio professionale, puntuale e molto umano.',
  },
  {
    stars: 5,
    text: '[…] hanno accompagnato in un lungo tragitto mia moglie, anziana e con frattura al femore non ancora operato, dimostrando impeccabile professionalità ed un’empatia umana essenziale nella loro attività.',
  },
  {
    stars: 5,
    text: 'Servizio ottimo, personale gentile e competente, consiglio il servizio a chiunque né abbia bisogno. Sono molto disponibili e attenti alle esigenze di chi richiede il servizio.',
  },
  {
    stars: 5,
    text: 'Servizio qualificato e puntuale. Grande cortesia e attenzione verso il paziente.',
  },
];
