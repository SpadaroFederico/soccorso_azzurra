import { FaqList } from '../components/Faq';
import { Reveal } from '../components/Reveal';
import type { Faq as FaqItem } from '../data/types';

/** Figma 1:272: colonna centrata da 768 px, eyebrow, titolo, elenco a fisarmonica. */
export function Faq({ items, title = 'Le domande che ci fanno più spesso' }: { items: FaqItem[]; title?: string }) {
  return (
    <section id="domande" className="relative isolate overflow-hidden" aria-labelledby="domande-title">
      {/* anelli mist, come l'anello del logo */}
      <div aria-hidden="true" className="pointer-events-none absolute top-10 -left-28 -z-10 size-56 rounded-full border-[1.25rem] border-mist lg:top-24 lg:-left-40 lg:size-[30rem] lg:border-[2.5rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-10 -z-10 hidden size-72 rounded-full bg-mist/70 lg:block" />
      <div className="mx-auto flex w-full max-w-[48rem] flex-col gap-8 px-4 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <Reveal className="flex flex-col gap-2">
          <p className="t-label text-azure-text">Domande frequenti</p>
          <h2 id="domande-title" className="t-h2 text-navy">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <FaqList items={items} />
        </Reveal>
      </div>
    </section>
  );
}
