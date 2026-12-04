import { GalleryGrid } from '../components/Gallery';
import { enter } from '../lib/motion';
import { Breadcrumbs } from './ServicePage';

/** Tutte le foto in griglia; toccandone una si apre il visualizzatore a schermo intero */
export function Foto() {
  return (
    <section className="relative isolate overflow-hidden bg-white" aria-labelledby="page-title">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-mist lg:-top-40 lg:-right-40 lg:size-[34rem]" />
      <div className="wrap pt-8 pb-(--section-y) lg:pt-14">
        <Breadcrumbs label="Foto" />
        <p {...enter(0.05, {}, 't-label mt-8 text-azure-text')}>Soccorso Azzurra</p>
        <h1 id="page-title" className="t-hero mt-3 text-navy [font-size:clamp(2.4rem,min(5.6vw,9vh),4.5rem)]">
          <span className="line-mask">
            <span style={{ ['--d' as string]: '100ms' }}>Le nostre foto</span>
          </span>
        </h1>
        <p {...enter(0.3, {}, 't-lead mt-5 max-w-[46ch] text-muted')}>I mezzi, l’equipaggio e il nostro lavoro di ogni giorno. Tocca una foto per vederla a schermo intero.</p>
        <div {...enter(0.45, {}, 'mt-12 lg:mt-16')}>
          <GalleryGrid />
        </div>
      </div>
    </section>
  );
}
