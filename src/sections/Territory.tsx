import { FIG } from '../assets/figma';
import { FigImg } from '../components/FigIcon';
import { TerritoryMap } from '../components/TerritoryMap';
import { Reveal } from '../components/Reveal';
import { NEAR_HOSPITALS } from '../data/hospitals';

/**
 * Figma 1:177 "Dove operiamo". Fondo deep, testo e città con un ospedale a pillola (pin arancio) a sinistra, a destra la carta
 * d'Italia con la copertura da Grottaglie (TerritoryMap). Le città sono quelle degli ospedali più vicini alla sede, mai confini né partner (RESEARCH.md §2).
 */
export function Territory() {
  return (
    <section id="dove-operiamo" className="on-dark relative bg-deep text-frost" aria-labelledby="dove-title">
      <div className="wrap grid gap-10 pt-16 pb-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-24 lg:pb-32">
        <Reveal className="flex flex-col items-start gap-2 lg:col-span-6">
          <p className="t-label text-azure-dark">Dove operiamo</p>
          <h2 id="dove-title" className="t-h2">
            Partiamo da Grottaglie, arriviamo dove serve
          </h2>
          <p className="max-w-[28rem] pt-2 text-frost/75">
            La sede è a Grottaglie (TA). Lavoriamo in tutta la Puglia e in tutta Italia.
          </p>
          <p className="pt-4 text-sm leading-5 font-semibold text-frost">Gli ospedali più vicini alla sede sono a:</p>
          <ul className="grid w-full gap-2 pt-2 sm:grid-cols-2">
            {NEAR_HOSPITALS.map((h) => (
              <li key={h.city} className="flex items-start gap-3 rounded-2xl border border-frost/20 px-4 py-3">
                <FigImg src={FIG.pin} size={16} className="mt-1 shrink-0" />
                <span className="flex flex-col">
                  <span className="leading-6 font-semibold text-snow">{h.city}</span>
                  <span className="text-sm leading-5 text-frost/75">{h.hospital}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <TerritoryMap className="rounded-[2rem] rounded-tr-[5rem] ring-1 ring-frost/10" />
        </Reveal>
      </div>
      <FigImg src={FIG.wave} width={390} height={36} className="pointer-events-none absolute inset-x-0 -bottom-px h-9 w-full max-w-none" />
    </section>
  );
}
