/**
 * Servizi alla persona ed eventi. Definizioni del cliente: non aggiungere modalità non confermate.
 */
export const CARE = [
  {
    id: 'accompagnamenti',
    kind: 'In auto',
    name: 'Accompagnamenti in auto',
    text: 'Accompagnamenti privati in auto, con e senza sedia a rotelle. Per visite, esami e terapie, quando l’ambulanza non serve ma da solo il paziente non ce la fa: lo accompagniamo e lo riportiamo a casa.',
  },
  {
    id: 'assistenza',
    kind: 'A domicilio',
    name: 'Infermieri, OSS e badanti',
    text: 'Infermieri, operatori socio-sanitari e badanti che conosciamo e con cui lavoriamo, per assistere la persona a casa.',
  },
  {
    id: 'eventi',
    kind: 'Su richiesta',
    name: 'Manifestazioni ed eventi',
    text: 'Assistenza sanitaria e primo soccorso a gare sportive, feste e manifestazioni. Ci mettiamo d’accordo con gli organizzatori.',
  },
] as const;

/**
 * Fornitura farmasanitari (cliente, 14/11/2026): ausili dati in prestito. Solo l'elenco e "chiedi cosa è disponibile":
 * niente fornitori, partner, prezzi o condizioni.
 */
export const AIDS = ['Stampelle', 'Girelli e deambulatori', 'Sedie a rotelle', 'Letti ortopedici'] as const;
export const AIDS_TEXT = 'Diamo in prestito ausili come stampelle, girelli e deambulatori, sedie a rotelle e letti ortopedici.';
export const AIDS_ASK = 'Quando ci chiami, chiedici cosa è disponibile.';
export const AIDS_WHATSAPP = 'Buongiorno, vorrei sapere se avete disponibile un ausilio (stampelle, girello, sedia a rotelle o letto ortopedico).';
