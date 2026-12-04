import { Reveal } from '../components/Reveal';
import { whatsappHref } from '../data/site';
import { AIDS, AIDS_ASK, AIDS_TEXT, AIDS_WHATSAPP } from '../data/care';

/**
 * Fornitura farmasanitari (cliente, 14/11/2026): ausili in prestito, solo l'elenco e "chiedi cosa è disponibile".
 * Niente fornitori, partner, prezzi o condizioni.
 */
export function Aids({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <section id="ausili" className="bg-white" aria-labelledby="ausili-title">
      <div className="wrap section">
        <div className="grid gap-10 border-t-2 border-navy pt-10 lg:grid-cols-12 lg:pt-14">
          <Reveal className="lg:col-span-4">
            <H id="ausili-title" className="t-h2 text-[clamp(1.875rem,3.4vw,3rem)]">
              Fornitura farmasanitari
            </H>
            <p className="mt-5 max-w-[34ch] text-muted">{AIDS_TEXT}</p>
            <p className="mt-3 max-w-[34ch] text-muted">{AIDS_ASK}</p>
            <p className="mt-6">
              <a href={whatsappHref(AIDS_WHATSAPP)} target="_blank" rel="noopener" className="link font-display text-lg font-semibold [font-stretch:108%]">
                Chiedi disponibilità<span className="sr-only"> su WhatsApp (si apre WhatsApp)</span>
              </a>
            </p>
          </Reveal>
          <Reveal as="ul" delay={0.1} className="grid grid-cols-1 border-t border-line-ink sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:self-end">
            {AIDS.map((a, i) => (
              <li
                key={a}
                className={'border-b border-line-ink py-5 font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-semibold leading-tight [font-stretch:115%] ' + (i % 2 === 1 ? 'sm:border-l sm:pl-6' : 'sm:pr-6')}
              >
                {a}
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
