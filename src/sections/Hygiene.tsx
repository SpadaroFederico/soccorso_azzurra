import { FIG } from '../assets/figma';
import { MaskIcon } from '../components/FigIcon';
import { Reveal } from '../components/Reveal';
import { HYGIENE } from '../data/guarantees';
import { withBase } from '../lib/url';

/**
 * Igiene (cliente, 14/11/2026), subito sotto "Scegli il tuo servizio": un riquadro con il gradiente del footer (navy → blue,
 * il testo chiaro resta AA), titolo e la frase del cliente a sinistra, due schede con le icone grandi a destra.
 * Mobile in colonna, con le schede a icona affiancata.
 */
export function Hygiene() {
  return (
    <section id="igiene" aria-labelledby="igiene-title">
      <div className="wrap pb-16 lg:pb-24">
        <Reveal
          className="on-dark relative isolate overflow-hidden rounded-[2rem] p-6 text-snow shadow-soft sm:p-8 lg:rounded-tl-[5rem] lg:p-12"
          style={{ background: 'linear-gradient(160deg, var(--color-navy) 0%, var(--color-blue) 100%)' }}
        >
          {/* anello come quello del logo, decorativo */}
          <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full border-[2.5rem] border-snow/[0.06] lg:size-[26rem]" />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="flex flex-col gap-3 lg:col-span-5">
              <p className="t-label text-ice">Igiene</p>
              <h2 id="igiene-title" className="t-h2">
                {HYGIENE.title}
              </h2>
              <p className="mt-3 border-l-4 border-amber pl-4 font-display text-lg leading-7 font-extrabold text-ice [font-stretch:110%] lg:text-xl lg:leading-8">
                {HYGIENE.quote}
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {HYGIENE.points.map((p) => (
                <li key={p.icon} className="flex gap-4 rounded-[1.75rem] bg-deep/30 p-5 ring-1 ring-snow/15 sm:flex-col sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-snow text-navy sm:size-16 sm:rounded-[1.25rem]">
                    <MaskIcon src={FIG.guarantees[p.icon]} size={28} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg leading-6 font-extrabold [font-stretch:110%] sm:text-xl sm:leading-7">{p.title}</h3>
                    <p className="text-frost">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* prodotti (cliente, 17/11/2026): logo ufficiale Golmar, bianco su trasparente, da golmar.com */}
          <p className="mt-8 flex flex-col gap-3 border-t border-snow/15 pt-6 text-frost sm:flex-row sm:items-center sm:gap-5 lg:mt-10">
            <img src={withBase('/img/golmar-logo.webp')} width={125} height={24} alt="Golmar" loading="lazy" decoding="async" className="h-6 w-auto shrink-0 self-start sm:self-center" />
            <span className="hidden h-6 w-px bg-snow/25 sm:block" aria-hidden="true" />
            <span>{HYGIENE.products}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
