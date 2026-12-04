import { useRef, useState, type KeyboardEvent } from 'react';
import { FIG } from '../assets/figma';
import { MaskIcon } from '../components/FigIcon';
import { Reveal } from '../components/Reveal';
import { MAIN_NEEDS, NEEDS, OTHER_NEEDS, type Need } from '../data/needs';
import { cn } from '../lib/cn';

/**
 * Figma 1:49 "Scegli il tuo servizio". Due tablist (servizi principali a scheda, altri servizi a pillola)
 * che comandano un solo pannello. Tutte le voci sono righe uguali (icona, nome, sottotitolo), in due gruppi.
 * Tutti i pannelli sono nell'HTML pre-renderizzato (SEO); quelli non scelti sono `hidden`.
 * Tastiera: frecce dentro ciascun gruppo, Home/End, Tab per uscire.
 */
/**
 * Riquadro illustrato del pannello: solo icone nei servizi (cliente, 15/11/2026: niente foto d'archivio, nessuna foto ripetuta).
 * Gradiente navy → blue come hero e igiene, puntini come il mare della carta, anelli come quello del logo,
 * l'icona del servizio grande in un cerchio chiaro con un punto ambra. Stesse proporzioni delle foto (2:1). Decorativo.
 */
function ServiceArt({ id }: { id: Need['id'] }) {
  return (
    <div
      aria-hidden="true"
      className="need-photo relative isolate aspect-[2/1] overflow-hidden rounded-[1.5rem]"
      style={{ background: 'linear-gradient(150deg, var(--color-navy) 0%, var(--color-blue) 100%)' }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(236_243_248/0.14)_1.2px,transparent_1.2px)] bg-size-[16px_16px]" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="absolute size-[16rem] rounded-full border border-snow/10 sm:size-[20rem]" />
        <span className="absolute size-[11rem] rounded-full border border-dashed border-snow/20 sm:size-[13.5rem]" />
        <span className="relative grid size-24 place-items-center rounded-full bg-snow text-navy shadow-[0_12px_32px_rgb(11_28_69/0.35)] ring-8 ring-snow/15 sm:size-28">
          <MaskIcon src={FIG.needs[id]} size={48} />
          <span className="absolute top-1 right-1 size-4 rounded-full bg-amber ring-4 ring-navy/0 sm:top-1.5 sm:right-1.5" />
        </span>
      </div>
      <span className="absolute -right-16 -bottom-20 size-56 rounded-full border-[1.75rem] border-snow/[0.06]" />
    </div>
  );
}

export function Needs() {
  const [active, setActive] = useState<Need['id']>('dimissioni');
  const [touched, setTouched] = useState(false);
  const refs = useRef<Partial<Record<Need['id'], HTMLButtonElement | null>>>({});

  const panelBox = useRef<HTMLDivElement>(null);

  const select = (id: Need['id']) => {
    setActive(id);
    setTouched(true);
  };

  // pillole sotto il pannello (mobile): se il pannello è uscito dallo schermo, lo riporta in vista
  const selectAndShow = (id: Need['id']) => {
    select(id);
    const box = panelBox.current;
    if (!box || window.matchMedia('(min-width: 1024px)').matches) return;
    requestAnimationFrame(() => {
      if (box.getBoundingClientRect().top < 0) {
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        box.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      }
    });
  };

  const onKey = (list: Need[]) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = list.findIndex((n) => n.id === (e.currentTarget.dataset.id as Need['id']));
    const go = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    const next = list[(go + list.length) % list.length];
    select(next.id);
    refs.current[next.id]?.focus();
  };

  // in ciascun gruppo è raggiungibile con Tab la voce scelta, oppure la prima se la scelta è nell'altro gruppo
  const tabIndex = (list: Need[], n: Need) => (list.some((x) => x.id === active) ? (n.id === active ? 0 : -1) : n === list[0] ? 0 : -1);

  const tabProps = (list: Need[], n: Need) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[n.id] = el;
    },
    id: `tab-${n.id}`,
    'data-id': n.id,
    type: 'button' as const,
    role: 'tab',
    'aria-selected': n.id === active,
    'aria-controls': `pannello-${n.id}`,
    tabIndex: tabIndex(list, n),
    onClick: () => select(n.id),
    onKeyDown: onKey(list),
  });

  /** `show`: le pillole sotto il pannello lo riportano in vista al clic (mobile) */
  const row = (list: Need[], n: Need, show = false) => {
    const on = n.id === active;
    return (
      <button
        key={n.id}
        {...tabProps(list, n)}
        onClick={() => (show ? selectAndShow(n.id) : select(n.id))}
        className={cn(
          'flex size-full min-h-[4.5rem] items-center sm:min-h-[5.25rem] gap-3 rounded-[1.25rem] border px-3 py-2.5 text-left transition-colors duration-300',
          on ? 'border-navy bg-navy shadow-soft' : 'border-line-ink bg-white hover:border-navy/40',
        )}
      >
        <span className={cn('grid size-11 shrink-0 place-items-center rounded-2xl transition-colors duration-300', on ? 'bg-amber text-call-ink' : 'bg-mist text-navy')}>
          <MaskIcon src={FIG.needs[n.id]} size={20} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className={cn('font-display text-base leading-5 font-extrabold [font-stretch:110%]', on ? 'text-snow' : 'text-ink')}>{n.label}</span>
          <span className={cn('text-sm leading-5', on ? 'text-snow/75' : 'text-muted')}>{n.sub}</span>
        </span>
      </button>
    );
  };

  return (
    <section id="servizi" className="relative isolate overflow-hidden" aria-labelledby="servizi-title">
      {/* cerchio mist dietro il titolo */}
      <div aria-hidden="true" className="pointer-events-none absolute top-6 -right-24 -z-10 size-64 rounded-full bg-mist/70 lg:hidden" />
      <div className="wrap needs grid gap-4 py-16 lg:grid-cols-12 lg:gap-x-10 lg:py-24" data-touched={touched ? '' : undefined}>
        <Reveal className="flex flex-col gap-2 lg:col-span-12 lg:mb-6">
          <p className="t-label text-azure-text">Servizi</p>
          <h2 id="servizi-title" className="t-h2 text-navy">
            Scegli il tuo servizio
          </h2>
        </Reveal>

        {/*
          Tutte le voci hanno la stessa forma e la stessa altezza (auto-rows-fr).
          Mobile: trasporti in ambulanza, pannello, poi gli altri servizi sotto il pannello (contents + order);
          da 1024 i due gruppi in colonna a sinistra e il pannello fisso a destra.
        */}
        <div className="contents lg:col-span-6 lg:flex lg:flex-col lg:gap-8">
          <div className="flex flex-col gap-3 pt-4 lg:pt-0">
            <p className="t-label text-azure-text">In ambulanza</p>
            <div role="tablist" aria-label="Trasporti in ambulanza" className="grid auto-rows-fr gap-2 sm:grid-cols-2">
              {MAIN_NEEDS.map((n) => row(MAIN_NEEDS, n))}
            </div>
          </div>

          <div className="order-1 mt-8 flex flex-col gap-3 lg:order-none lg:mt-0">
            <p className="t-label text-azure-text">Altri servizi</p>
            <div role="tablist" aria-label="Altri servizi" className="grid auto-rows-fr gap-2 sm:grid-cols-2">
              {OTHER_NEEDS.map((n) => row(OTHER_NEEDS, n, true))}
            </div>
          </div>
        </div>

        <div ref={panelBox} className="relative mt-4 scroll-mt-[calc(var(--header-h)+1rem)] lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-6 lg:mt-0 lg:self-start">
          {/* forma mist dietro il pannello: su mobile esce ai lati, da 1024 esce a destra */}
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-4 top-24 -bottom-6 -z-10 rounded-tl-[3rem] rounded-br-[3rem] bg-mist lg:top-16 lg:-right-[50vw] lg:-bottom-12 lg:left-24 lg:rounded-br-none lg:rounded-tl-[6rem] lg:rounded-bl-[6rem]" />
          {NEEDS.map((n) => (
            <div
              key={n.id}
              id={`pannello-${n.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${n.id}`}
              hidden={n.id !== active}
              className="need-panel card overflow-hidden p-2 shadow-soft"
            >
              <ServiceArt id={n.id} />
              <div className="flex flex-col items-start gap-3 p-4 pt-5 sm:p-6">
                <p className="t-label text-azure-text">{n.sub}</p>
                <h3 className="t-h3 text-navy">{n.title}</h3>
                <p className="text-lg leading-[1.625] text-muted">{n.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
