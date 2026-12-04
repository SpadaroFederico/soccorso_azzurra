/**
 * Foto del carosello in home e della pagina /foto. `photo` è la chiave in src/data/photos.ts.
 * Tutte foto vere del cliente, ognuna una volta sola nel sito: «Pronti a partire» è nella hero e quindi non qui.
 * Si vedono intere ovunque (cliente, 15/11/2026: niente ritagli): le schede prendono le proporzioni della foto.
 * Unico taglio voluto: il concerto senza l'etichetta Instagram in alto (servizio-eventi).
 * `caption` non si vede (cliente, 17/11/2026: niente testi sotto le foto): descrive la foto ai lettori di schermo.
 */
export interface GalleryItem {
  id: string;
  /** chiave in PHOTOS; senza, il segnaposto a righe */
  photo?: string;
  caption: string;
  /** object-position della foto nel ritaglio */
  position?: string;
}

export const GALLERY: GalleryItem[] = [
  { id: 'mezzi', photo: 'galleria-mezzi', caption: 'Due ambulanze di Soccorso Azzurra a Grottaglie' },
  { id: 'frontale', photo: 'galleria-frontale', caption: 'Un’ambulanza di Soccorso Azzurra vista di fronte' },
  { id: 'vano-piazza', photo: 'galleria-vano-piazza', caption: 'Un’ambulanza di Soccorso Azzurra con le porte posteriori aperte' },
  { id: 'vano', photo: 'galleria-vano', caption: 'Il vano sanitario' },
  { id: 'struttura', photo: 'galleria-struttura', caption: 'Un’ambulanza di Soccorso Azzurra davanti a un edificio' },
  { id: 'concerto', photo: 'galleria-concerto', caption: 'Un operatore di Soccorso Azzurra a un concerto alle Cave di Fantiano' },
  { id: 'estero', photo: 'galleria-estero', caption: 'Un’ambulanza di Soccorso Azzurra sotto il cartello per Coblenza' },
  { id: 'catanzaro', photo: 'galleria-catanzaro', caption: 'Un’ambulanza di Soccorso Azzurra in piazza a Catanzaro' },
];
