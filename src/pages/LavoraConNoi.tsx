import { Fragment } from 'react';
import { ApplicationCta } from '../components/Forms';
import { Reveal } from '../components/Reveal';
import { JOIN } from '../data/joinUs';
import type { Faq as FaqItem } from '../data/types';
import { Faq } from '../sections/Faq';
import { Breadcrumbs } from './ServicePage';
import { enter } from '../lib/motion';

export const LAVORA_FAQS: FaqItem[] = [
  {
    q: 'Posso candidarmi come libero professionista?',
    a: 'Sì, anche con partita IVA. Nel messaggio scrivi cosa fai e in che zona lavori.',
  },
  {
    q: 'Posso fare il volontario senza esperienza?',
    a: 'Sì. Scrivici quando sei disponibile e ti richiamiamo per spiegarti come funziona.',
  },
  {
    q: 'In quali zone cercate collaboratori?',
    a: 'Dove ci sono pazienti da seguire, quindi anche fuori dalla provincia di Taranto. Indica i comuni in cui puoi lavorare.',
  },
  {
    q: 'Cosa succede dopo che vi ho scritto?',
    a: 'Ti richiamiamo per conoscerci. Quando serve la tua figura nella tua zona, ti contattiamo noi.',
  },
];

export function LavoraConNoi() {
  return (
    <>
      <section className="bg-mist text-ink" aria-labelledby="page-title">
        <div className="wrap pt-8 pb-16 lg:pt-14 lg:pb-24">
          <Breadcrumbs label="Lavora con noi" onColor />
          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p {...enter(0.05, {}, 't-label')}>Infermieri, OSS, badanti, autisti, volontari</p>
              <h1 id="page-title" className="t-hero mt-4 [font-size:clamp(2.4rem,min(5.6vw,9vh),5rem)]">
                {['Lavora con', 'Soccorso Azzurra'].map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && ' '}
                    <span className="line-mask">
                      <span style={{ ['--d' as string]: `${100 + i * 120}ms` }}>{line}</span>
                    </span>
                  </Fragment>
                ))}
              </h1>
            </div>
            <div {...enter(0.45, {}, 'lg:col-span-5 lg:self-end')}>
              <p className="t-lead">{JOIN.lead}</p>
              <a href="#candidatura" className="btn btn-ink btn-lg mt-8">
                Candidati
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="rete-title">
        <div className="wrap section">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal as="h2" id="rete-title" className="t-h2 text-[clamp(1.9rem,3.6vw,3.25rem)] lg:col-span-5">
              Chi cerchiamo
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <ul className="border-t border-line-ink">
                {JOIN.who.map((w) => (
                  <li key={w} className="border-b border-line-ink py-3.5 font-display text-[1.25rem] font-semibold [font-stretch:110%]">
                    {w}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-20 lg:mt-28">
            <h2 className="t-h2 text-[clamp(1.9rem,3.6vw,3.25rem)]">Come funziona</h2>
            <ol className="mt-10 grid grid-cols-1 border-t border-line-ink md:grid-cols-3">
              {JOIN.steps.map((st, i) => (
                <li key={st.title} className={'border-b border-line-ink py-8 md:border-b-0 md:pr-8 ' + (i > 0 ? 'md:border-l md:pl-8' : '')}>
                  <span className="t-num block text-[2.75rem] leading-none text-blue" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-[1.3125rem] font-semibold [font-stretch:108%]">
                    <span className="sr-only">Passo {i + 1}: </span>
                    {st.title}
                  </h3>
                  <p className="mt-3 max-w-[36ch] text-muted">{st.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="candidatura" className="bg-paper" aria-labelledby="candidatura-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="candidatura-title" className="t-h2 text-[clamp(1.9rem,3.6vw,3.25rem)]">
              Candidati
            </h2>
            <p className="mt-6 max-w-[34ch] text-muted">Ci bastano poche righe: poi ti richiamiamo noi.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="card p-6 shadow-soft lg:p-8">
              <ApplicationCta />
            </div>
          </div>
        </div>
      </section>

      <Faq items={LAVORA_FAQS} title="Domande sulla collaborazione" />
    </>
  );
}
