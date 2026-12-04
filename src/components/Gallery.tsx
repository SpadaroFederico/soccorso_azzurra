import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { FIG } from '../assets/figma';
import { GALLERY, type GalleryItem } from '../data/gallery';
import { cn } from '../lib/cn';
import { MaskIcon } from './FigIcon';
import { PhotoFrame } from './PhotoFrame';
import { PHOTOS } from '../data/photos';

/**
 * Foto di Soccorso Azzurra: carosello (home e Chi siamo), griglia (/foto) e visualizzatore a schermo intero.
 * Toccando una foto si apre il visualizzatore con tutte le foto: scorrimento a scatto (swipe su telefono),
 * frecce, tastiera (frecce, Esc) e la striscia delle miniature, cioè l'elenco completo.
 * Il visualizzatore è un <dialog> nativo: focus intrappolato, Esc, sfondo inerte.
 */

const frameId = (g: GalleryItem) => g.photo ?? `galleria-${g.id}`;
/** larghezza/altezza della foto (4:5 per i segnaposto): le schede seguono la foto, niente ritagli */
const ratio = (g: GalleryItem) => {
  const p = PHOTOS[frameId(g)];
  return p ? p.width / p.height : 0.8;
};

function Arrow({ dir, size = 20 }: { dir: 'prev' | 'next'; size?: number }) {
  return <MaskIcon src={FIG.chevron} size={size} className={dir === 'next' ? '-rotate-90' : 'rotate-90'} />;
}

function RoundButton({ dir, onClick, label, disabled, dark }: { dir: 'prev' | 'next'; onClick: () => void; label: string; disabled?: boolean; dark?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-full border transition-[opacity,border-color,background-color] duration-300 disabled:opacity-35',
        dark ? 'border-snow/30 text-snow hover:bg-snow/10' : 'border-line-ink bg-white text-navy hover:border-navy',
      )}
    >
      <Arrow dir={dir} />
    </button>
  );
}

/** indice della slide più vicina al bordo sinistro del contenitore */
const nearest = (track: HTMLElement) => {
  const kids = [...track.children] as HTMLElement[];
  const left = track.getBoundingClientRect().left;
  let best = 0;
  let dist = Infinity;
  kids.forEach((k, i) => {
    const d = Math.abs(k.getBoundingClientRect().left - left - (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0));
    if (d < dist) {
      dist = d;
      best = i;
    }
  });
  return best;
};

const scrollToIndex = (track: HTMLElement | null, i: number, instant = false) => {
  const el = track?.children[i] as HTMLElement | undefined;
  if (!track || !el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollTo({ left: el.offsetLeft - track.offsetLeft - (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0), behavior: instant || reduce ? 'auto' : 'smooth' });
};

/* --------------------------------------------------------------- */

export function Lightbox({ open, index, onClose }: { open: boolean; index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(index);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setCurrent(index);
      // subito alla foto scelta, senza animazione (il dialog ora ha un layout)
      const t = track.current;
      const el = t?.children[index] as HTMLElement | undefined;
      if (t && el) t.scrollLeft = el.offsetLeft - t.offsetLeft;
    } else if (!open && d.open) d.close();
  }, [open, index]);

  const go = (i: number) => {
    const n = (i + GALLERY.length) % GALLERY.length;
    setCurrent(n);
    scrollToIndex(track.current, n);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(current + 1);
    else if (e.key === 'ArrowLeft') go(current - 1);
  };

  const g = GALLERY[current];
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={onClose}
      onKeyDown={onKey}
      aria-label="Foto di Soccorso Azzurra"
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-deep p-0 text-snow backdrop:bg-deep/70"
    >
      <div className="flex h-full flex-col">
        <div className="wrap flex h-(--header-h) shrink-0 items-center justify-between gap-4">
          <p className="text-sm leading-5 font-semibold" aria-live="polite">
            <span className="t-num">{current + 1}</span> / {GALLERY.length}
            <span className="sr-only">: {g.caption}</span>
          </p>
          <button type="button" onClick={onClose} className="grid size-12 place-items-center rounded-full border border-snow/30 hover:bg-snow/10" aria-label="Chiudi le foto">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="relative min-h-0 flex-1">
          <ul
            ref={track}
            onScroll={(e) => {
              const i = nearest(e.currentTarget);
              if (i !== current) setCurrent(i);
            }}
            className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          >
            {GALLERY.map((item) => (
              <li key={item.id} className="flex h-full w-full shrink-0 snap-center items-center justify-center px-4 lg:px-24">
                <figure className="flex max-h-full w-full max-w-5xl flex-col items-center gap-3">
                  <PhotoFrame
                    id={frameId(item)}
                    label={item.caption}
                    sizes="100vw"
                    position={item.position}
                    className="aspect-[4/3] max-h-[calc(100dvh-14rem)] w-full rounded-[1.5rem] [&_img]:object-contain"
                  />
                </figure>
              </li>
            ))}
          </ul>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between px-6 lg:flex">
            <span className="pointer-events-auto">
              <RoundButton dir="prev" dark label="Foto precedente" onClick={() => go(current - 1)} />
            </span>
            <span className="pointer-events-auto">
              <RoundButton dir="next" dark label="Foto successiva" onClick={() => go(current + 1)} />
            </span>
          </div>
        </div>

        {/* elenco di tutte le foto */}
        <ul className="no-scrollbar wrap flex shrink-0 gap-2 overflow-x-auto py-4" aria-label="Tutte le foto">
          {GALLERY.map((item, i) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Foto ${i + 1}: ${item.caption}`}
                aria-current={i === current ? 'true' : undefined}
                className={cn('block overflow-hidden rounded-xl border-2 transition-[border-color,opacity] duration-300', i === current ? 'border-amber' : 'border-transparent opacity-60 hover:opacity-100')}
              >
                <PhotoFrame id={frameId(item)} label="" sizes="96px" position={item.position} className="h-14 w-20 [&_span]:hidden [&_img+*]:hidden" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

/** hook comune: quale foto aprire nel visualizzatore */
function useLightbox() {
  const [state, setState] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });
  const openAt = useCallback((index: number) => setState({ open: true, index }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  return { ...state, openAt, close };
}

function Tile({
  item,
  i,
  onOpen,
  className,
  tabIndex,
  brand = false,
}: {
  item: GalleryItem;
  i: number;
  onOpen: (i: number) => void;
  className?: string;
  tabIndex?: number;
  /** cornice con il logo: solo nel carosello (cliente, 15/11/2026) */
  brand?: boolean;
}) {
  return (
    <button type="button" tabIndex={tabIndex} onClick={() => onOpen(i)} className={cn('group block w-full text-left', className)} aria-label={`Apri la foto: ${item.caption}`}>
      <PhotoFrame
        id={frameId(item)}
        label={item.caption}
        sizes="(min-width: 1024px) 25vw, 50vw"
        position={item.position}
        brand={brand}
        natural
        className="aspect-[4/5] rounded-[2rem] shadow-soft transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-y-1"
      />
    </button>
  );
}

/**
 * Carosello che scorre da solo, a tutta larghezza (due copie della serie per un giro continuo; la seconda è nascosta
 * ai lettori di schermo e fuori dal Tab). Si ferma al passaggio del mouse, al focus e con il bottone pausa (WCAG 2.2.2).
 * Con prefers-reduced-motion resta fermo e si scorre a mano. In alto a sinistra il link alla pagina /foto.
 */
export function GalleryMarquee({ title = 'Le nostre foto', allHref }: { title?: string; allHref: string }) {
  const [paused, setPaused] = useState(false);
  const lb = useLightbox();
  const set = (copy: boolean) => (
    <ul className="flex shrink-0 gap-4 pr-4 lg:gap-6 lg:pr-6" aria-label={copy ? undefined : title} aria-hidden={copy || undefined}>
      {GALLERY.map((item, i) => (
        <li
          key={item.id}
          className="w-[calc(11rem*var(--ar))] shrink-0 sm:w-[calc(13rem*var(--ar))] lg:w-[calc(15rem*var(--ar))]"
          style={{ ['--ar' as string]: ratio(item) }}
        >
          <Tile item={item} i={i} onOpen={lb.openAt} tabIndex={copy ? -1 : undefined} brand />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap" data-paused={paused || undefined}>
      <div className="wrap flex items-center justify-between gap-4">
        <a href={allHref} className="group inline-flex min-h-12 items-center gap-2 font-semibold text-navy no-underline">
          <span className="link">Vai alle foto</span>
          <span className="grid size-8 place-items-center rounded-full bg-mist transition-transform duration-300 group-hover:translate-x-1">
            <Arrow dir="next" size={16} />
          </span>
        </a>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="marquee-toggle inline-flex min-h-12 items-center gap-2 rounded-full border border-line-ink bg-white px-4 text-sm leading-5 font-semibold text-navy hover:border-navy"
          aria-label={paused ? 'Riprendi lo scorrimento delle foto' : 'Ferma lo scorrimento delle foto'}
        >
          <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />}
          </svg>
          <span aria-hidden="true">{paused ? 'Riprendi' : 'Pausa'}</span>
        </button>
      </div>
      <div className="marquee-viewport no-scrollbar mt-5 pb-6">
        <div className="marquee flex w-max pl-(--gutter)">
          {set(false)}
          {set(true)}
        </div>
      </div>
      <Lightbox open={lb.open} index={lb.index} onClose={lb.close} />
    </div>
  );
}

/** Tutte le foto in griglia (pagina /foto) */
export function GalleryGrid() {
  const lb = useLightbox();
  return (
    <>
      {/* a colonne (masonry): le foto hanno altezze diverse e si vedono intere */}
      <ul className="gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
        {GALLERY.map((item, i) => (
          <li key={item.id} className="mb-8 break-inside-avoid">
            <Tile item={item} i={i} onOpen={lb.openAt} />
          </li>
        ))}
      </ul>
      <Lightbox open={lb.open} index={lb.index} onClose={lb.close} />
    </>
  );
}
