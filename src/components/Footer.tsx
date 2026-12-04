import { FOOTER_SERVICES, known, SITE } from '../data/site';
import { Logo } from './Logo';
import { withBase } from '../lib/url';

const NAV = [
  { href: withBase('/#chi-siamo'), label: 'Chi siamo' },
  { href: withBase('/#servizi'), label: 'Servizi' },
  { href: withBase('/foto'), label: 'Foto' },
  { href: withBase('/#recensioni'), label: 'Recensioni' },
  { href: withBase('/#dove-operiamo'), label: 'Dove operiamo' },
  { href: withBase('/lavora-con-noi'), label: 'Lavora con noi' },
  { href: withBase('/#domande'), label: 'Domande frequenti' },
];

const LEGAL = [
  { href: withBase('/privacy'), label: 'Privacy' },
  { href: withBase('/cookie'), label: 'Cookie' },
];

const linkCls = 'font-semibold text-snow underline-offset-4 hover:underline';

/**
 * Footer (Figma 1:304, ampliato il 14/11/2026). Gradiente come la hero, fermato al blue così il testo resta AA fino in fondo.
 * Sopra: logo, una riga su chi siamo e il numero grande come link testuale (i bottoni Chiama/WhatsApp restano in header e hero).
 * Poi tre colonne: contatti (telefono e WhatsApp sullo stesso numero, email, sede), servizi (link alle pagine dei servizi:
 * sono l'unico collegamento dalla home, utile a Google, 22/11/2026) e pagine. In fondo: copyright, privacy, cookie e l'avvertenza 112.
 * Mobile in colonna; da 768 contatti e pagine affiancati; da 1024 tutto su una riga.
 */
export function Footer() {
  return (
    <footer
      className="on-dark relative isolate overflow-hidden text-snow"
      style={{ background: 'linear-gradient(160deg, var(--color-navy) 0%, var(--color-blue) 100%)' }}
    >
      {/* anello come quello del logo, decorativo */}
      <span aria-hidden="true" className="pointer-events-none absolute -right-32 -bottom-40 -z-10 size-[28rem] rounded-full border-[3rem] border-snow/[0.05]" />

      <div className="wrap grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-4">
          <div className="flex items-center gap-3">
            <Logo size={56} decorative />
            <p className="font-display text-lg leading-7 font-black uppercase [font-stretch:115%]">{SITE.name}</p>
          </div>
          <p className="max-w-[26rem] text-frost">
            Ambulanza privata con sede a {SITE.city} ({SITE.province}). Lavoriamo in Puglia e in tutta Italia, {SITE.hours}.
          </p>
          <div className="flex flex-col gap-1">
            <p className="t-label text-ice">Per prenotare</p>
            <a href={SITE.phone.href} className="self-start font-display text-3xl leading-tight font-black text-snow [font-stretch:115%] underline-offset-4 hover:underline">
              {SITE.phone.display}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-3">
          <p className="t-label text-ice">Contatti</p>
          <ul className="flex flex-col gap-3 text-frost">
            <li>
              Telefono e WhatsApp:{' '}
              <a href={SITE.phone.href} className={`${linkCls} whitespace-nowrap`}>
                {SITE.phone.display}
              </a>
            </li>
            <li>
              Email:{' '}
              <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                {SITE.email}
              </a>
            </li>
            {/* indirizzo esatto [DA FORNIRE]: compare da solo quando è in SITE.legal (DA-COMPLETARE.md) */}
            <li>
              Sede: {SITE.city} ({SITE.province})
              {known(SITE.legal.indirizzo) && (
                <span className="block text-sm leading-5 text-frost/85">Indirizzo: {SITE.legal.indirizzo}</span>
              )}
            </li>
          </ul>
        </div>

        <nav aria-label="Servizi" className="flex flex-col gap-4 lg:col-span-3">
          <p className="t-label text-ice">Servizi</p>
          <ul className="flex flex-col gap-2">
            {FOOTER_SERVICES.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-6 items-center font-semibold no-underline hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Piè di pagina" className="flex flex-col gap-4 lg:col-span-2">
          <p className="t-label text-ice">Il sito</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-6 items-center font-semibold no-underline hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-snow/15">
        <div className="wrap flex flex-col gap-3 py-5 text-sm leading-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-semibold text-snow">
            Siamo un servizio privato e non sostituiamo il 118. Per le emergenze sanitarie chiama il{' '}
            <a href="tel:112" className="underline underline-offset-2">
              112
            </a>
            .
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-frost">
            <span>
              © {new Date().getFullYear()} {SITE.name}
            </span>
            {LEGAL.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-6 items-center underline-offset-2 hover:underline">
                {l.label}
              </a>
            ))}
            <span>
              Realizzato da{' '}
              <a href="https://semplivo.fspadaro.it" target="_blank" rel="noopener" className="inline-flex min-h-6 items-center font-semibold text-snow underline underline-offset-2">
                Semplivo
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
