import { useEffect, useRef, useState } from 'react';
import { FIG } from '../assets/figma';
import { SITE, whatsappHref } from '../data/site';
import { FigImg, MaskIcon } from './FigIcon';
import { Logo } from './Logo';
import { withBase } from '../lib/url';
import { cn } from '../lib/cn';

/** Navigazione: per intero da 1280 px; sotto, nel menu a scomparsa (con le domande frequenti) */
const NAV = [
  { href: withBase('/#chi-siamo'), label: 'Chi siamo' },
  { href: withBase('/#servizi'), label: 'Servizi' },
  { href: withBase('/foto'), label: 'Foto' },
  { href: withBase('/#dove-operiamo'), label: 'Dove operiamo' },
  { href: withBase('/#lavora'), label: 'Lavora con noi' },
];
const MENU = [...NAV, { href: withBase('/#domande'), label: 'Domande frequenti' }];

/**
 * Figma 1:4 + 1:330. Barra deep con l'avvertenza 112 (scorre via), poi header sticky su paper/85 con sfocatura:
 * logo (+ nome da 768 px), Chiama e WhatsApp a pillola, menu.
 * Menu (sotto 1280 px): bottone a tre linee che diventa una X, pannello che scende dall'header con le voci in sequenza,
 * Chiama/WhatsApp in fondo. Aperto: pagina sotto bloccata e inerte, Esc chiude e riporta il focus sul bottone.
 */
export function Header({ currentPath }: { currentPath: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    // l'header deve stare in cima: se la barra 112 è ancora visibile, la si fa scorrere via
    const top = header.current?.getBoundingClientRect().top ?? 0;
    if (top > 0) window.scrollBy({ top, behavior: 'instant' as ScrollBehavior });
    root.style.overflow = 'hidden';
    const away = [document.getElementById('main'), document.querySelector('footer')].filter(Boolean) as HTMLElement[];
    away.forEach((el) => el.setAttribute('inert', ''));
    panel.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onWide = () => window.matchMedia('(min-width: 1280px)').matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onWide);
    return () => {
      root.style.overflow = '';
      away.forEach((el) => el.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onWide);
    };
  }, [open]);

  const isCurrent = (href: string) => withBase(currentPath) === href;

  return (
    <>
      <a href="#main" className="skip-link">
        Vai al contenuto
      </a>
      <div className="bg-deep">
        <p className="wrap flex items-center justify-center gap-2 py-2 text-center text-xs leading-4 text-frost">
          <FigImg src={FIG.alert} size={16} />
          <span className="px-3 sm:px-0">
            Per le emergenze sanitarie chiama il{' '}
            <a href="tel:112" className="font-bold underline underline-offset-2">
              112
            </a>
            . Siamo un servizio privato e non sostituiamo il 118.
          </span>
        </p>
      </div>
      <header
        ref={header}
        data-menu={open ? 'open' : undefined}
        className={cn('site-header sticky top-0 z-(--z-header) border-b border-line-ink/60 backdrop-blur-md transition-colors duration-300', open ? 'bg-paper' : 'bg-paper/85')}
      >
        <div className="wrap flex h-(--header-h) items-center justify-between gap-3">
          <a href={withBase('/')} className="flex min-h-12 min-w-0 items-center gap-3 no-underline" aria-label={`${SITE.name}, home`}>
            <Logo size={44} priority decorative className="shrink-0" />
            <span className="font-display text-base leading-6 font-black tracking-[0.025em] [font-stretch:115%] text-navy uppercase max-md:hidden" aria-hidden="true">
              {SITE.name}
            </span>
          </a>

          <nav aria-label="Principale" className="hidden items-center gap-6 xl:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="nav-link whitespace-nowrap" aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a href={SITE.phone.href} className="btn btn-call min-h-12 px-4" aria-label={`Chiama ${SITE.phone.display}`}>
              <FigImg src={FIG.phone} size={20} />
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener" className="btn btn-wa min-h-12 px-4" aria-label="Scrivici su WhatsApp (si apre WhatsApp)">
              <FigImg src={FIG.whatsapp} size={20} />
            </a>
            <button
              ref={button}
              type="button"
              className="menu-button grid size-12 place-items-center rounded-full border border-line-ink bg-white text-navy xl:hidden"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        <div id="menu" ref={panel} className="menu-panel xl:hidden" inert={!open}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-28 -bottom-28 size-80 rounded-full border-[1.25rem] border-mist/80" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-16 -left-20 size-56 rounded-full bg-mist/70" />
          <nav aria-label="Menu" className="wrap relative flex min-h-full flex-col gap-8 pt-6 pb-8">
            <ul className="flex flex-col">
              {MENU.map((item, i) => (
                <li key={item.href} className="menu-item border-b border-line-ink/70" style={{ ['--i' as string]: i }}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    className="flex min-h-14 items-center justify-between gap-4 py-2 font-display text-[1.625rem] leading-tight font-black tracking-[-0.02em] [font-stretch:115%] text-navy no-underline aria-[current=page]:text-blue"
                  >
                    {item.label}
                    <MaskIcon src={FIG.arrow} size={20} className="text-navy/45" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu-item mt-auto flex flex-col gap-3 sm:flex-row" style={{ ['--i' as string]: MENU.length }}>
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
          </nav>
        </div>
      </header>
    </>
  );
}
