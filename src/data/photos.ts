/**
 * Foto di Soccorso Azzurra (tutte vere, del cliente): la hero (post Instagram, materiali/img1) e quelle arrivate il
 * 15/11/2026 (960x480, in /photos). Niente più foto d'archivio (cliente, 15/11/2026): i servizi senza una foto vera
 * mostrano il riquadro illustrato con l'icona (ServiceArt in src/sections/Needs.tsx).
 * Per aggiungerne una: file in /photos, `node scripts/optimize-images.mjs` (o le varianti a mano), voce qui con misure e alt.
 */
import type { Asset } from '../components/Img';

/** foto vere del cliente arrivate a 960x480 (15/11/2026): niente variante da 1600 */
const real = (slug: string, alt: string, height = 480): Asset => ({
  slug,
  own: true,
  width: 960,
  height,
  alt,
  variants: [
    ['', 960],
    ['-sm', 480],
  ],
});

export const PHOTOS: Partial<Record<string, Asset>> = {
  // hero (cliente, 15/11/2026): «Pronti a partire», l'operatore in tuta accanto al mezzo. Ogni foto compare una volta sola.
  hero: real('galleria-ambulanza', 'Un operatore di Soccorso Azzurra in tuta protettiva accanto all’ambulanza, pronto a partire'),
  // le due ambulanze a Grottaglie (1080x793), prima foto del carosello
  'galleria-mezzi': {
    slug: 'hero',
    own: true,
    width: 1080,
    height: 793,
    alt: 'Due ambulanze di Soccorso Azzurra parcheggiate davanti a una chiesa a Grottaglie',
    variants: [
      ['', 1080],
      ['-md', 960],
      ['-sm', 480],
    ],
  },
  // 17/11/2026: foto del cliente ridimensionate con l'IA (960x480)
  'galleria-catanzaro': real('galleria-catanzaro', 'Un’ambulanza di Soccorso Azzurra di sera in piazza Montenero, a Catanzaro'),
  'galleria-struttura': real('galleria-struttura', 'Un’ambulanza di Soccorso Azzurra parcheggiata davanti a un edificio bianco, in una giornata di sole'),
  'galleria-frontale': real('galleria-frontale', 'Un’ambulanza di Soccorso Azzurra vista di fronte'),
  'galleria-vano-piazza': real('galleria-vano-piazza', 'Un’ambulanza di Soccorso Azzurra con le porte posteriori aperte in una piazza, di sera'),
  'galleria-vano': real('galleria-vano', 'Il vano sanitario visto dalle porte posteriori: barella, sedili e attrezzature'),
  // senza l'etichetta Instagram in alto (servizio-eventi, 960x432)
  'galleria-concerto': real('servizio-eventi', 'Un operatore di Soccorso Azzurra davanti al pubblico di un concerto alle Cave di Fantiano', 432),
  'galleria-estero': real('galleria-estero', 'Un’ambulanza di Soccorso Azzurra sotto il cartello per Coblenza, in Germania'),
};
