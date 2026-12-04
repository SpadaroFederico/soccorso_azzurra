import { Fragment } from 'react';
import { BigPhone, CallButton, EmailLine, EmergencyNote, LiveStatus, WhatsAppButton } from '../components/Contact';
import { CheckIcon, InfoIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { RouteLine } from '../components/RouteLine';
import { TRANSPORT_SERVICES } from '../data/services';
import type { ServiceData } from '../data/types';
import { enter } from '../lib/motion';
import { Faq } from '../sections/Faq';
import { withBase } from '../lib/url';

export function Breadcrumbs({ label, onColor = false }: { label: string; onColor?: boolean }) {
  return (
    <nav aria-label="Percorso" className={'text-[0.9375rem] ' + (onColor ? 'text-ink' : 'text-muted')}>
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a href={withBase('/')} className="link">
            Home
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">
          {label}
        </li>
      </ol>
    </nav>
  );
}

/** Hero delle pagine interne: H1 a righe, lead, blocco telefono; sotto, il percorso del servizio */
export function PageHero({
  label,
  kind,
  h1,
  lead,
  whatsappText,
  children,
}: {
  label: string;
  kind?: string;
  h1: string[];
  lead: string;
  whatsappText?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-white" aria-labelledby="page-title">
      <div className="wrap pt-8 pb-14 lg:pt-14 lg:pb-20">
        <Breadcrumbs label={label} />
        <div className="relative mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* forma mist dietro il blocco telefono: da 1024 sale fino in cima ed esce a destra */}
          <div aria-hidden="true" className="pointer-events-none absolute -z-10 hidden rounded-bl-[6rem] bg-mist lg:block lg:-top-60 lg:-right-[50vw] lg:-bottom-10 lg:left-[calc(58.333%-1rem)]" />
          <div className="lg:col-span-7">
            {kind && <p {...enter(0.05, {}, 't-label text-muted')}>{kind}</p>}
            <h1 id="page-title" className="t-hero mt-4 text-navy [font-size:clamp(2.4rem,min(5.6vw,9vh),5rem)]">
              {h1.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && ' '}
                  <span className="line-mask">
                    <span style={{ ['--d' as string]: `${100 + i * 120}ms` }}>{line}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p {...enter(0.4, {}, 't-lead mt-7 max-w-[46ch] text-muted')}>{lead}</p>
          </div>
          <div {...enter(0.5, {}, 'relative lg:col-span-5 lg:self-end')}>
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-4 -inset-y-7 -z-10 rounded-tr-[3rem] rounded-bl-[3rem] bg-mist lg:hidden" />
            <LiveStatus />
            <BigPhone className="mt-3" />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <CallButton className="w-full sm:w-auto" />
              <WhatsAppButton className="w-full sm:w-auto" text={whatsappText} />
            </div>
            <EmailLine className="mt-4" />
            <EmergencyNote className="mt-4" />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

/** Pagine dei servizi di trasporto: stesso schema, contenuto vero e diverso per ognuna */
export function ServicePage({ service: s }: { service: ServiceData }) {
  const others = TRANSPORT_SERVICES.filter((x) => x.id !== s.id);
  return (
    <>
      <PageHero label={s.name === 'Dialisi' ? 'Trasporto dializzati' : s.name} kind={s.kind} h1={s.h1} lead={s.lead} whatsappText={s.whatsappText}>
        <div {...enter(0.7, {}, 'mt-14 lg:mt-20')}>
          <RouteLine route={s.route} onLoad size="lg" />
        </div>
        <dl {...enter(0.8, {}, 'grid-lines mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4')}>
          {s.meta.map(([k, v]) => (
            <div key={k} className="p-5 lg:p-6">
              <dt className="t-label text-muted">{k}</dt>
              <dd className="mt-2 font-display text-[1.125rem] leading-snug font-semibold [font-stretch:106%]">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {s.notice && (
        <section aria-label="Avvertenza" className="bg-white">
          <div className="wrap pb-14">
            <p className="flex max-w-[78ch] items-start gap-4 border-l-[3px] border-amber bg-paper px-6 py-5 text-[1.0625rem]">
              <InfoIcon className="mt-0.5 size-6 shrink-0 text-navy" />
              <span>{s.notice}</span>
            </p>
          </div>
        </section>
      )}

      <section className="bg-paper" aria-labelledby="dettagli-title">
        <div className="wrap section">
          <h2 id="dettagli-title" className="sr-only">
            Il servizio nel dettaglio
          </h2>
          {s.sections.map((sec, i) => (
            <Reveal key={sec.h2} className={'grid gap-6 border-t border-line-ink pt-10 lg:grid-cols-12 lg:gap-12 ' + (i > 0 ? 'mt-14' : '')}>
              <h3 className="t-h3 text-[clamp(1.6rem,2.6vw,2.25rem)] lg:col-span-5">{sec.h2}</h3>
              <div className="space-y-5 lg:col-span-6 lg:col-start-7">
                {sec.body.map((p) => (
                  <p key={p.slice(0, 32)} className="max-w-[62ch]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}

          <Reveal className="mt-20 lg:mt-28">
            <h3 className="t-h2 text-[clamp(1.9rem,3.6vw,3.25rem)]">Come funziona</h3>
            <ol className="mt-10 grid grid-cols-1 border-t border-line-ink md:grid-cols-3">
              {s.steps.map((st, i) => (
                <li key={st} className={'border-b border-line-ink py-8 md:border-b-0 md:pr-8 ' + (i > 0 ? 'md:border-l md:pl-8' : '')}>
                  <span className="t-num block text-[2.75rem] leading-none text-blue" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h4 className="mt-4 font-display text-[1.3125rem] leading-snug font-semibold [font-stretch:108%]">
                    <span className="sr-only">Passo {i + 1}: </span>
                    {st}
                  </h4>
                  <p className="mt-3 max-w-[36ch] text-muted">{s.stepsText[i]}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-20 grid gap-8 border-t-2 border-navy pt-10 lg:mt-28 lg:grid-cols-12">
            <h3 className="t-h3 text-[clamp(1.6rem,2.6vw,2.25rem)] lg:col-span-5">Cosa portare con il paziente</h3>
            <ul className="lg:col-span-6 lg:col-start-7">
              {s.prepare.map((p) => (
                <li key={p} className="flex gap-4 border-b border-line-ink py-4">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-navy" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Faq items={s.faqs} title="Domande su questo servizio" />

      <nav aria-labelledby="altri-title" className="bg-white">
        <div className="wrap pb-(--section-y)">
          <h2 id="altri-title" className="t-label text-muted">
            Altri trasporti
          </h2>
          <ul className="grid-lines mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.id}>
                <a href={withBase(o.path)} className="group flex min-h-24 flex-col justify-between p-5 no-underline lg:p-6">
                  <span className="t-label text-muted">{o.kind}</span>
                  <span className="mt-2 font-display text-[1.375rem] font-bold [font-stretch:115%] group-hover:text-navy-letter">{o.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

    </>
  );
}
