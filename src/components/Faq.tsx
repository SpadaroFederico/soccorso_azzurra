import { FIG } from '../assets/figma';
import type { Faq } from '../data/types';
import { cn } from '../lib/cn';

/** FAQ con <details> (funziona senza JS). Figma 1:278: righe con bordo line-ink, domanda Archivo Bold 16, chevron 16. */
export function FaqList({ items, tone = 'light' }: { items: Faq[]; tone?: 'light' | 'dark' }) {
  const line = tone === 'dark' ? 'border-line' : 'border-line-ink';
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className={cn('group border-b', line)}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
            <span className={cn('font-display text-base leading-6 font-bold tracking-[-0.02em]', tone === 'dark' ? 'text-snow' : 'text-navy')}>{f.q}</span>
            <img
              src={FIG.chevron}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className={cn('max-w-[62ch] pb-5', tone === 'dark' ? 'text-muted-dark' : 'text-muted')}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
