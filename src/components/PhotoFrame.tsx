import { FIG } from '../assets/figma';
import { PHOTOS } from '../data/photos';
import { cn } from '../lib/cn';
import { FigImg } from './FigIcon';
import { Img } from './Img';
import { Logo } from './Logo';

/**
 * Spazio per una foto (Figma: "Img - Spazio per foto"). Con la foto collegata in src/data/photos.ts: <Img> con srcset.
 * Senza: il segnaposto del design, righe diagonali stripe/stripe-2, icona e didascalia, stesso formato.
 * Forma (raggi, proporzioni, ombra) la decide chi lo usa.
 * `brand` (richiesta del cliente, 15/11/2026: «cornice con il logo» come i profili Instagram curati): sulle sole foto di
 * Soccorso Azzurra (`own`), un filo bianco interno e in basso a sinistra un'etichetta chiara con il solo badge (cliente, 18/11/2026: senza il nome). Solo nel carosello della home. Le foto d’archivio
 * restano senza, per non farle passare per nostre. Il raggio del filo segue quello della cornice (--frame-r).
 */
export function PhotoFrame({
  id,
  label,
  className,
  sizes = '(min-width: 1024px) 40vw, 100vw',
  priority = false,
  position,
  brand = false,
  natural = false,
}: {
  id: string;
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** object-position della foto, per scegliere cosa resta nel ritaglio */
  position?: string;
  /** cornice con il logo, solo sulle foto `own` */
  brand?: boolean;
  /** proporzioni della foto stessa: si vede intera, senza ritaglio (vince sull'aspect della classe) */
  natural?: boolean;
}) {
  const photo = PHOTOS[id];
  return (
    <div
      className={cn('need-photo relative overflow-hidden', !photo && 'photo-stripes', className)}
      style={photo && natural ? { aspectRatio: `${photo.width} / ${photo.height}` } : undefined}
    >
      {photo ? (
        <Img asset={photo} sizes={sizes} priority={priority} className="absolute inset-0 size-full object-cover" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4" aria-hidden="true">
          <FigImg src={FIG.photo} size={28} />
          <span className="text-center text-xs leading-4 font-semibold tracking-[0.2em] text-navy/80 uppercase">{label}</span>
        </div>
      )}
      {photo?.own && brand && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[calc(var(--frame-r,2rem)-0.625rem)] ring-[1.5px] ring-snow/75 ring-inset" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 flex items-center rounded-full sm:bottom-5 sm:left-5 bg-snow/95 p-1 shadow-[0_6px_18px_rgb(11_28_69/0.28)]"
          >
            <Logo size={26} decorative className="shrink-0" />
          </span>
        </>
      )}
    </div>
  );
}
