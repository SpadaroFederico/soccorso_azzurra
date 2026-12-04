import { CheckIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { CALL_INFO } from '../data/guarantees';

/** "Cosa ci serve sapere quando chiami" (cliente, 14/11/2026): corto, come lo direbbe l'operatore al telefono. */
export function CallInfo() {
  return (
    <section id="prenotare" className="relative isolate overflow-hidden" aria-labelledby="prenotare-title">
      <div className="wrap grid gap-8 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
        <Reveal className="flex flex-col gap-2 lg:col-span-5">
          <p className="t-label text-azure-text">Prenotare</p>
          <h2 id="prenotare-title" className="t-h2 text-navy">
            {CALL_INFO.title}
          </h2>
          <p className="t-lead pt-2 text-muted">{CALL_INFO.lead}</p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2rem] bg-mist p-6 lg:col-span-7 lg:p-8">
          <p className="font-semibold text-navy">{CALL_INFO.intro}</p>
          <ul className="mt-3 flex flex-col">
            {CALL_INFO.items.map((it) => (
              <li key={it} className="flex gap-3 border-b border-navy/10 py-3 text-ink last:border-b-0">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-navy" />
                {it}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t-2 border-navy/15 pt-4 text-ink">{CALL_INFO.pickup}</p>
        </Reveal>
      </div>
    </section>
  );
}
