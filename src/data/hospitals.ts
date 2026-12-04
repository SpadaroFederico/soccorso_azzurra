/**
 * Ospedali del territorio verificati (RESEARCH.md §2). Compaiono solo come luoghi serviti,
 * mai come partner o convenzioni. Il nuovo Ospedale San Cataldo non è operativo e non va inserito.
 * Coordinate: posizione degli ospedali da OpenStreetMap/Nominatim (12/11/2026); per la sede, il centro di Grottaglie
 * (indirizzo esatto [DA FORNIRE]). Sulla carta si usa solo la sede.
 */
export interface Place {
  city: string;
  lat: number;
  lon: number;
  hospital: string;
  note?: string;
  /** sede di Soccorso Azzurra */
  base?: boolean;
}

export const PLACES: Place[] = [
  { city: 'Grottaglie', lat: 40.5362, lon: 17.4342, hospital: 'Presidio San Marco', note: 'Sede di Soccorso Azzurra', base: true },
  { city: 'Taranto', lat: 40.4651, lon: 17.2481, hospital: 'Ospedale SS. Annunziata' },
  { city: 'Statte', lat: 40.5396, lon: 17.2771, hospital: 'Ospedale San Giuseppe Moscati' },
  { city: 'Martina Franca', lat: 40.7058, lon: 17.3438, hospital: 'Ospedale Valle d’Itria' },
  { city: 'Manduria', lat: 40.4027, lon: 17.6399, hospital: 'Ospedale Marianna Giannuzzi' },
];

/** Comuni di riferimento sulla mappa, per orientarsi (OpenStreetMap/Nominatim, 12/11/2026) */
export const MAP_TOWNS = [
  { name: 'Castellaneta', lat: 40.6304, lon: 16.9347 },
  { name: 'Ginosa', lat: 40.5798, lon: 16.7562 },
] as const;

/**
 * Gli ospedali più vicini alla sede ("Dove operiamo"), con il nome. Francavilla Fontana e Brindisi aggiunti dal cliente
 * il 17/11/2026 (ospedali dell'ASL Brindisi, RESEARCH.md §2). Solo luoghi serviti, mai confini né partner.
 */
export const NEAR_HOSPITALS = [
  { city: 'Grottaglie', hospital: 'Presidio San Marco' },
  { city: 'Taranto', hospital: 'Ospedale SS. Annunziata' },
  { city: 'Martina Franca', hospital: 'Ospedale Valle d’Itria' },
  { city: 'Manduria', hospital: 'Ospedale Marianna Giannuzzi' },
  { city: 'Francavilla Fontana', hospital: 'Ospedale Dario Camberlingo' },
  { city: 'Brindisi', hospital: 'Ospedale Antonio Perrino' },
] as const;
