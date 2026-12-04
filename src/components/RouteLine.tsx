import type { Route } from '../data/types';
import { cn } from '../lib/cn';

/**
 * Linea di percorso partenza → arrivo: l'elemento di composizione del sito.
 * Tre pezzi, così nulla si deforma a nessuna larghezza: due tratti che crescono (scaleX)
 * e, a metà, il tracciato ECG del logo a proporzioni fisse, che si disegna (pathLength).
 * Si anima quando il Reveal che la contiene entra in vista, oppure al caricamento (`onLoad`, hero).
 */
export function RouteLine({
  route,
  tone = 'light',
  onLoad = false,
  className,
  size = 'md',
}: {
  route: Route;
  tone?: 'light' | 'dark';
  onLoad?: boolean;
  className?: string;
  size?: 'md' | 'lg';
}) {
  const label = tone === 'dark' ? 'text-white' : 'text-ink';
  const sub = tone === 'dark' ? 'text-muted-dark' : 'text-muted';
  const line = onLoad ? 'grow-on-load' : 'grow-line';
  const h = size === 'lg' ? 'h-12' : 'h-9';
  return (
    <figure className={cn('w-full', className)}>
      <div className={cn('relative flex items-center', h)} aria-hidden="true">
        <span className={cn('absolute inset-x-0 top-1/2 border-t-[1.5px] border-dashed', tone === 'dark' ? 'border-white/25' : 'border-ink/20')} />
        <span className={cn(line, 'relative h-[2.5px] flex-1 origin-left rounded-full bg-amber')} style={{ ['--ld' as string]: '0ms' }} />
        <svg viewBox="0 0 64 40" className={cn('relative shrink-0 overflow-visible', size === 'lg' ? 'h-12 w-[4.8rem]' : 'h-9 w-[3.6rem]')}>
          <path
            d="M0 20 H10 L18 6 L28 34 L38 2 L47 28 L54 20 H64"
            pathLength={1}
            fill="none"
            stroke="var(--color-amber)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={onLoad ? 'draw-on-load' : 'draw-path'}
            style={{ ['--ld' as string]: '420ms' }}
          />
        </svg>
        <span className={cn(line, 'relative h-[2.5px] flex-1 origin-left rounded-full bg-amber')} style={{ ['--ld' as string]: '760ms' }} />
      </div>
      <div className="mt-2 flex items-start justify-between gap-6">
        <span className="flex items-center gap-2.5">
          <span className={cn('size-3 shrink-0 rounded-full border-2', tone === 'dark' ? 'border-white' : 'border-navy')} aria-hidden="true" />
          <span>
            <span className={cn('t-label block', sub)}>Partenza</span>
            <span className={cn('font-display text-lg font-semibold [font-stretch:108%]', label)}>{route.from}</span>
          </span>
        </span>
        <span className="flex items-center gap-2.5 text-right">
          <span>
            <span className={cn('t-label block', sub)}>{route.roundTrip ? 'Andata e ritorno' : 'Arrivo'}</span>
            <span className={cn('font-display text-lg font-semibold [font-stretch:108%]', label)}>{route.to}</span>
          </span>
          <span className="size-3 shrink-0 rounded-full bg-amber" aria-hidden="true" />
        </span>
      </div>
      <figcaption className="sr-only">
        Tragitto: da {route.from} a {route.to}
        {route.roundTrip ? ', andata e ritorno' : ''}.
      </figcaption>
    </figure>
  );
}
