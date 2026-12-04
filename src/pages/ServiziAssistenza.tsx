import { Reveal } from '../components/Reveal';
import { CARE } from '../data/care';
import type { Faq as FaqItem } from '../data/types';
import { Aids } from '../sections/Aids';
import { Faq } from '../sections/Faq';
import { PageHero } from './ServicePage';
import { withBase } from '../lib/url';

export const SERVIZI_FAQS: FaqItem[] = [
  {
    q: 'Dopo una dimissione potete mandare un infermiere o una badante a casa?',
    a: 'Sì. Dicci di cosa ha bisogno la persona e per quanto tempo, e ti proponiamo chi può seguirla.',
  },
  {
    q: 'Quando basta l’accompagnamento in auto?',
    a: 'Quando il paziente sta seduto in auto e, con un aiuto, riesce a salire e scendere. Se deve stare sdraiato o resta in carrozzina, serve l’ambulanza.',
  },
  {
    q: 'Come si organizza l’assistenza sanitaria a un evento?',
    a: 'Chiamaci con data, luogo, durata e tipo di evento, e vediamo insieme quante persone e quali mezzi servono.',
  },
  {
    q: 'Gli ausili si comprano o si noleggiano?',
    a: 'Li diamo in prestito. Quando ci chiami, chiedici cosa è disponibile in quel momento.',
  },
];

export function ServiziAssistenza() {
  return (
    <>
      <PageHero
        label="Servizi e assistenza"
        kind="Assistenza alla persona"
        h1={['Infermieri e badanti', 'a domicilio']}
        lead="Oltre ai trasporti in ambulanza: infermieri, OSS e badanti a casa, accompagnamenti in auto a visite ed esami, assistenza sanitaria agli eventi e ausili in prestito."
      />

      <section className="bg-paper" aria-labelledby="persona-title">
        <div className="wrap section">
          <Reveal as="h2" id="persona-title" className="t-h2 max-w-[16ch] text-[clamp(1.9rem,3.6vw,3.25rem)]">
            Assistenza a casa, in auto e agli eventi
          </Reveal>
          <Reveal className="grid-lines grid-lines-paper mt-12 grid grid-cols-1 lg:grid-cols-3" amount={0.1}>
            {CARE.map((c) => (
              <article key={c.id} className="p-6 sm:p-8 lg:p-10">
                <p className="t-label text-muted">{c.kind}</p>
                <h3 className="t-h3 mt-3">{c.name}</h3>
                <p className="mt-4 text-muted">{c.text}</p>
                {c.id === 'accompagnamenti' && (
                  <p className="mt-4 text-muted">
                    Se il paziente deve viaggiare sdraiato o in carrozzina, ci sono{' '}
                    <a href={withBase('/#servizi')} className="link font-semibold text-ink">
                      i trasporti in ambulanza
                    </a>
                    .
                  </p>
                )}
              </article>
            ))}
          </Reveal>
          <Reveal as="p" className="mt-8 max-w-[70ch] text-muted">
            Cerchiamo infermieri, OSS, badanti, autisti e volontari.{' '}
            <a href={withBase('/lavora-con-noi')} className="link font-semibold text-ink">
              Lavora con noi
            </a>
            .
          </Reveal>
        </div>
      </section>

      <Aids />
      <Faq items={SERVIZI_FAQS} title="Domande sull’assistenza" />
    </>
  );
}
