import { useEffect, useState } from 'react';
import { withBase } from '../lib/url';

export const COOKIE_NOTICE_KEY = 'sa-informativa-cookie';

/**
 * Avviso informativo sui cookie. Il sito usa solo strumenti tecnici: per le linee guida del Garante (10/06/2021)
 * non serve consenso, quindi niente "accetta/rifiuta" (sarebbe fuorviante), solo l'informazione e "Ho capito".
 * La chiusura si ricorda in localStorage (strumento tecnico, descritto nella cookie policy).
 * Compare dopo l'idratazione: niente differenze tra HTML pre-renderizzato e client.
 */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // dopo il primo frame: l'avviso non entra nel rendering iniziale (LCP) e non tocca l'idratazione
    const id = requestAnimationFrame(() => {
      let seen = false;
      try {
        seen = Boolean(localStorage.getItem(COOKIE_NOTICE_KEY));
      } catch {
        /* memoria non disponibile: si mostra l'avviso */
      }
      if (!seen) setOpen(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!open) return null;
  const close = () => {
    try {
      localStorage.setItem(COOKIE_NOTICE_KEY, new Date().toISOString().slice(0, 10));
    } catch {
      /* memoria non disponibile: l'avviso si chiude solo per questa visita */
    }
    setOpen(false);
  };

  return (
    <section
      aria-label="Informativa sui cookie"
      className="fixed inset-x-3 bottom-3 z-(--z-header) mx-auto flex max-w-[30rem] items-center justify-between gap-3 rounded-[1.75rem] border border-line-ink bg-white py-2 pr-2 pl-5 text-sm leading-5 text-ink shadow-soft sm:inset-x-auto sm:left-4"
    >
      <p>
        Usiamo solo cookie tecnici, niente profilazione.{' '}
        <a href={withBase('/cookie')} className="link">
          Cookie policy
        </a>
      </p>
      <button type="button" onClick={close} className="btn btn-ink min-h-12 shrink-0 px-5">
        Ho capito
      </button>
    </section>
  );
}
