/**
 * Chi siamo, dal testo fornito dal cliente il 13/11/2026 (RESEARCH.md §1): fondazione nel 2006 (corretto dal cliente
 * il 14/11/2026, prima 2008), organizzazione di volontariato iscritta al RUNTS, volontari e operatori formati,
 * collaborazioni con le strutture sanitarie della zona e con chi organizza eventi. Tolto per regola il nome del responsabile.
 * Nessun numero inventato (equipaggi, mezzi, trasporti fatti).
 */
export const ABOUT = {
  title: 'A Grottaglie dal 2006',
  lead: 'Soccorso Azzurra è nata a Grottaglie nel 2006. Da allora portiamo in ambulanza chi da solo non può spostarsi: anziani, persone allettate, pazienti appena dimessi o da ricoverare.',
  points: [
    {
      icon: 'personale',
      title: 'Volontari e operatori formati',
      text: 'Sono loro a venire a prendere il paziente, in reparto o a casa, e a restare con lui per tutto il viaggio.',
    },
    {
      icon: 'odv',
      title: 'Un’organizzazione di volontariato',
      text: 'Siamo iscritti al RUNTS, il Registro unico nazionale del Terzo settore.',
    },
    {
      icon: 'strutture',
      title: 'Con chi lavoriamo',
      text: 'Prima di tutto con i privati e le famiglie, che ci chiamano direttamente. Poi con le strutture sanitarie della zona e con chi organizza manifestazioni ed eventi.',
    },
  ],
} as const;
