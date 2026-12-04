import { FIG } from '../assets/figma';
import { MaskIcon } from '../components/FigIcon';
import { GalleryMarquee } from '../components/Gallery';
import { Reveal } from '../components/Reveal';
import { ABOUT } from '../data/about';
import { withBase } from '../lib/url';

const ICON = {
  personale: FIG.guarantees.personale,
  odv: FIG.needs.assistenza,
  strutture: FIG.needs.ricoveri,
} as const;

/**
 * Chi siamo, subito dopo la hero. A sinistra titolo e presentazione; a destra una scheda con tre righe a icona
 * (chi trovi a bordo, che cosa siamo, con chi lavoriamo). Sotto, senza stacchi, il carosello delle foto con "Vai alle foto".
 * Mobile in colonna; da 1024 testo in 5 colonne, scheda in 7, centrati in verticale.
 */
export function About() {
  return (
    <section id="chi-siamo" className="relative isolate overflow-hidden" aria-labelledby="chi-siamo-title">
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 -left-24 -z-10 size-72 rounded-full border-[1.25rem] border-mist/70 lg:-left-40 lg:size-[28rem] lg:border-[1.75rem]" />
      <div className="wrap grid gap-8 pt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-24">
        <Reveal className="flex flex-col gap-2 lg:col-span-5">
          <p className="t-label text-azure-text">Chi siamo</p>
          <h2 id="chi-siamo-title" className="t-h2 text-navy">
            {ABOUT.title}
          </h2>
          <p className="t-lead pt-4 text-ink">{ABOUT.lead}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="card divide-y divide-line-ink px-5 shadow-soft sm:px-8 lg:rounded-tr-[5rem]">
            {ABOUT.points.map((p) => (
              <li key={p.icon} className="flex gap-4 py-5 sm:gap-5 sm:py-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mist text-navy">
                  <MaskIcon src={ICON[p.icon]} size={24} />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg leading-6 font-extrabold text-navy [font-stretch:110%]">{p.title}</h3>
                  <p className="text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="mt-12 lg:mt-16">
        <GalleryMarquee allHref={withBase('/foto')} />
      </Reveal>
    </section>
  );
}
