import { FIG } from '../assets/figma';
import { FigImg } from '../components/FigIcon';
import { Logo } from '../components/Logo';
import { PhotoFrame } from '../components/PhotoFrame';
import { SITE, whatsappHref } from '../data/site';
import { enter } from '../lib/motion';

/**
 * Figma 1:13. Gradiente navy → blue → sky (160°), stato "Attivi 24/7", titolo Archivo Black con "Con cura." in ice,
 * tracciato ECG, lead, Chiama e WhatsApp a pillola, foto con il badge del logo a cavallo del bordo, onda paper in fondo.
 * Mobile come nel Figma (tutto in colonna); da 1024 px testo a sinistra e foto a destra.
 */
export function Hero() {
  return (
    <section id="hero" className="on-dark relative overflow-hidden text-snow" style={{ background: 'var(--hero-gradient)' }} aria-labelledby="hero-title">
      <div className="wrap relative grid gap-10 pt-12 pb-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-20 lg:pb-32">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <p {...enter(0.05, {}, 'flex items-center gap-2 rounded-full bg-snow/15 px-3 py-1 text-xs leading-4 font-semibold tracking-[0.2em] uppercase')}>
            <span className="live-dot" aria-hidden="true" />
            Attivi 24/7
          </p>

          <h1 id="hero-title" className="t-hero [text-wrap:wrap]">
            <span className="line-mask">
              <span style={{ ['--d' as string]: '150ms' }}>Ti portiamo dove serve.</span>
            </span>{' '}
            <span className="line-mask">
              <span className="text-ice" style={{ ['--d' as string]: '270ms' }}>
                Con cura.
              </span>
            </span>
          </h1>

          <FigImg src={FIG.ecg} width={256} height={40} className="h-10 w-64" />

          <p className="t-lead max-w-[28rem] text-snow/85">Ambulanza privata con sede a Grottaglie. Riportiamo a casa chi viene dimesso, portiamo nella struttura chi va ricoverato e facciamo trasferimenti in Puglia, in tutta Italia e all’estero.</p>

          <div {...enter(0.62, {}, 'flex flex-col items-start gap-3 pt-3 sm:flex-row')}>
            <a href={SITE.phone.href} className="btn btn-call">
              <FigImg src={FIG.phone} size={20} />
              Chiama {SITE.phone.display}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener" className="btn btn-wa">
              <FigImg src={FIG.whatsapp} size={20} />
              WhatsApp
              <span className="sr-only"> (si apre WhatsApp)</span>
            </a>
          </div>
        </div>

        <div {...enter(0.3, { y: 24 }, 'relative lg:col-span-5')}>
          <PhotoFrame
            id="hero"
            label="Foto ambulanza"
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
            position="66% 50%"
            className="aspect-square rounded-[2.5rem] rounded-tr-[6rem] shadow-soft"
          />
          <div className="absolute -bottom-8 -left-6 rounded-full shadow-soft lg:-left-10">
            <Logo size={96} priority />
          </div>
        </div>
      </div>
      {/* onda paper che apre la sezione successiva (Figma 1:47: 48 px, vettore dal 25%) */}
      <FigImg src={FIG.wave} width={390} height={36} className="pointer-events-none absolute inset-x-0 -bottom-px h-9 w-full max-w-none" />
    </section>
  );
}
