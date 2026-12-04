import { useRef, useState } from 'react';
import { FIG } from '../assets/figma';
import { MaskIcon } from '../components/FigIcon';
import { StarIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { GOOGLE_RATING, REVIEWS, type Review } from '../data/reviews';
import { cn } from '../lib/cn';

/** stelle in un ambra scuro: 4.7:1 sul bianco, si leggono anche come grafica (WCAG 1.4.11) */
function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <span role="img" aria-label={`${n} stelle su 5`} className={cn('flex gap-0.5 text-[#b85f00]', className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={cn('size-4', i >= n && 'opacity-25')} />
      ))}
    </span>
  );
}

function Card({ r }: { r: Review }) {
  return (
    <figure className="flex h-full flex-col gap-3 rounded-[1.5rem] border border-line-ink bg-white px-5 py-4">
      <figcaption className="flex items-center justify-between gap-3 text-sm leading-5 text-muted">
        <Stars n={r.stars} />
        <span>Recensione su Google</span>
      </figcaption>
      <blockquote className="text-[0.9375rem] leading-6 text-ink">
        <p>«{r.text}»</p>
      </blockquote>
    </figure>
  );
}

const btn =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-ink bg-white text-sm leading-5 font-semibold text-navy hover:border-navy';

/**
 * Recensioni Google (cliente, 14/11/2026): solo stelle e testo, mai i nomi. Testi in src/data/reviews.ts, presi dalla scheda Google.
 * Prima di "Lavora con noi". Schede rettangolari larghe e basse che scorrono da sole come il carosello delle foto
 * (classi .marquee: pausa con mouse, focus e bottone; ferme e scorrevoli a mano con movimento ridotto).
 * Scorrimento a mano (cliente, 17/11/2026): le frecce, lo swipe o la rotellina fermano il nastro dove si trova e lo
 * rendono scorrevole a scatti (data-manual); "Riprendi" lo fa ripartire.
 */
export function Reviews() {
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  /** ferma il nastro e porta lo scroll dove il nastro era arrivato; poi, se c'è, fa un passo */
  const goManual = (dir = 0) => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const first = tr.querySelector('ul');
    const card = tr.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 16 : vp.clientWidth * 0.8;
    const smooth: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (!manual) {
      const t = getComputedStyle(tr).transform;
      const offset = t && t !== 'none' ? -new DOMMatrixReadOnly(t).m41 : 0;
      const setW = first?.getBoundingClientRect().width ?? 0;
      const start = setW ? offset % setW : offset;
      setManual(true);
      requestAnimationFrame(() => {
        vp.scrollLeft = start;
        if (dir) vp.scrollBy({ left: dir * step, behavior: smooth });
      });
      return;
    }
    if (dir) vp.scrollBy({ left: dir * step, behavior: smooth });
  };

  const set = (copy: boolean) => (
    <ul className="flex shrink-0 items-stretch gap-4 pr-4" aria-label={copy ? undefined : 'Recensioni su Google'} aria-hidden={copy || undefined}>
      {REVIEWS.map((r, i) => (
        <li key={i} className="w-[20rem] shrink-0 sm:w-[28rem] lg:w-[32rem]">
          <Card r={r} />
        </li>
      ))}
    </ul>
  );

  const running = !paused && !manual;
  return (
    <section id="recensioni" className="pt-16 lg:pt-24" aria-labelledby="recensioni-title">
      <Reveal className="wrap flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="t-label text-azure-text">Recensioni</p>
          <h2 id="recensioni-title" className="t-h2 text-navy">
            Cosa scrivono di noi su Google
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-3xl leading-none font-black text-navy [font-stretch:115%]">{GOOGLE_RATING.score}</span>
          <span className="flex flex-col gap-0.5">
            <Stars n={5} />
            <a href={GOOGLE_RATING.href} target="_blank" rel="noopener" className="link text-sm leading-5 font-semibold text-navy">
              {GOOGLE_RATING.count} recensioni su Google
              <span className="sr-only"> (si apre Google Maps)</span>
            </a>
          </span>
        </div>
      </Reveal>

      <div className="marquee-wrap mt-6" data-paused={paused || undefined} data-manual={manual || undefined}>
        <div
          ref={viewport}
          className="marquee-viewport no-scrollbar"
          onWheel={(e) => {
            if (!manual && Math.abs(e.deltaX) > Math.abs(e.deltaY)) goManual();
          }}
          onTouchStart={() => {
            if (!manual) goManual();
          }}
        >
          <div ref={track} className="marquee marquee-slow flex w-max pl-(--gutter)">
            {set(false)}
            {set(true)}
          </div>
        </div>
        <div className="wrap mt-3 flex justify-end gap-2">
          <button type="button" onClick={() => goManual(-1)} className={cn(btn, 'size-11')} aria-label="Recensione precedente">
            <MaskIcon src={FIG.chevron} size={18} className="rotate-90" />
          </button>
          <button type="button" onClick={() => goManual(1)} className={cn(btn, 'size-11')} aria-label="Recensione successiva">
            <MaskIcon src={FIG.chevron} size={18} className="-rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (running) setPaused(true);
              else {
                setManual(false);
                setPaused(false);
              }
            }}
            className={cn(btn, 'marquee-toggle px-4')}
            aria-label={running ? 'Ferma lo scorrimento delle recensioni' : 'Riprendi lo scorrimento delle recensioni'}
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
              {running ? <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" /> : <path d="M4 2.5v11l9-5.5z" />}
            </svg>
            <span aria-hidden="true">{running ? 'Pausa' : 'Riprendi'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
