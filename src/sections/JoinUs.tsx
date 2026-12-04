import { ApplicationCta } from '../components/Forms';
import { Reveal } from '../components/Reveal';
import { JOIN } from '../data/joinUs';

/**
 * Figma 1:217 "Lavora con noi": testo a sinistra, scheda di candidatura a destra.
 * Da 1024 due colonne uguali e alte uguali (items-stretch): a sinistra il riquadro dei tre passaggi riempie
 * la colonna fino al fondo della scheda. Mobile in colonna come nel Figma.
 */
export function JoinUs() {
  return (
    <section id="lavora" aria-labelledby="lavora-title">
      <div className="wrap grid gap-10 pt-16 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:pt-24">
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="t-label text-azure-text">Lavora con noi</p>
            <h2 id="lavora-title" className="t-h2 text-navy">
              Puoi lavorare con noi
            </h2>
          </div>
          <p className="t-lead text-muted">{JOIN.lead}</p>
          <ol className="flex flex-col gap-5 rounded-[2rem] bg-mist p-6 sm:p-8 lg:flex-1 lg:justify-center lg:gap-8">
            {JOIN.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-black text-snow" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-lg leading-6 font-extrabold text-navy [font-stretch:110%]">{s.title}</span>
                  <span className="text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1} className="card flex flex-col p-6 shadow-soft sm:p-8">
          <ApplicationCta />
        </Reveal>
      </div>
    </section>
  );
}
