import { useEffect, useRef, useState } from 'react';
import { APPLY_EMAIL, APPLY_SUBJECT, mailtoHref, whatsappHref } from '../data/site';
import { JOIN, ROLES, applicationText, type Role } from '../data/joinUs';
import { FIG } from '../assets/figma';
import { FigImg } from './FigIcon';
import { CheckIcon, CopyIcon, MailIcon } from './Icons';
import { withBase } from '../lib/url';
import { cn } from '../lib/cn';

/**
 * Candidatura senza modulo (cliente, 14/11/2026): si sceglie la figura (pillole come nel selettore dei servizi),
 * una guida dice cosa scrivere, due bottoni aprono WhatsApp o la posta con il messaggio già pronto per quella figura
 * (senza anteprima né indirizzo in chiaro, cliente 14/11/2026).
 * "Copia l'indirizzo email" per chi non ha un programma di posta. Il sito non invia né conserva nulla.
 */
export function ApplicationCta({ idPrefix = 'figura' }: { idPrefix?: string }) {
  const [role, setRole] = useState<Role | undefined>();
  const [copied, setCopied] = useState<'ok' | 'error' | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const text = applicationText(role);
  const subject = role?.as ? `${APPLY_SUBJECT}: ${role.label.toLowerCase()}` : APPLY_SUBJECT;
  const emailBody = `${text}\n\nVi allego il curriculum.\n`;

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(APPLY_EMAIL);
      setCopied('ok');
    } catch {
      setCopied('error');
    }
    timer.current = window.setTimeout(() => setCopied(null), 2600);
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <fieldset>
        <legend className="t-h3 text-navy">Scegli la tua figura</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <label
              key={r.id}
              className={cn(
                'relative flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 text-sm leading-5 font-semibold transition-colors duration-300',
                'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy',
                role?.id === r.id ? 'border-navy bg-navy text-snow' : 'border-line-ink bg-white text-navy hover:border-navy/40',
              )}
            >
              <input
                type="radio"
                name={idPrefix}
                value={r.id}
                checked={role?.id === r.id}
                onChange={() => setRole(r)}
                className="sr-only"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="rounded-[1.5rem] bg-paper p-5">
        <p className="t-label text-azure-text">Cosa scriverci</p>
        <ul className="mt-3 flex flex-col gap-2">
          {JOIN.guide.map((g) => (
            <li key={g} className="flex gap-2.5 text-ink">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-azure" />
              {g}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-5 text-muted">Il curriculum, se ce l’hai, allegalo all’email o mandalo su WhatsApp.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={whatsappHref(text)} target="_blank" rel="noopener" className="btn btn-wa w-full sm:flex-1">
          <FigImg src={FIG.whatsapp} size={20} />
          Candidati su WhatsApp
          <span className="sr-only"> (si apre WhatsApp)</span>
        </a>
        <a href={mailtoHref(APPLY_EMAIL, subject, emailBody)} className="btn btn-ink w-full sm:flex-1">
          <MailIcon className="size-5" />
          Candidati via email
        </a>
      </div>

      <div className="-mt-2 flex flex-col items-center gap-1 text-center text-sm leading-5 text-muted">
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-navy underline-offset-4 hover:underline"
        >
          {copied === 'ok' ? <CheckIcon key="ok" className="copy-pop size-5 text-wa" /> : <CopyIcon className="size-5" />}
          {copied === 'ok' ? 'Indirizzo copiato' : 'Copia l’indirizzo email'}
          <span className="sr-only"> ({APPLY_EMAIL})</span>
        </button>
        <span role="status" aria-live="polite" className="min-h-5">
          {copied === 'ok' && <span className="sr-only">Indirizzo email copiato.</span>}
          {copied === 'error' && <>Non riesco a copiarlo da qui. L’indirizzo è <span className="font-semibold break-all text-ink">{APPLY_EMAIL}</span></>}
        </span>
      </div>

      <p className="mt-auto border-t border-line-ink pt-4 text-sm leading-5 text-muted">
        Il sito non salva nulla: il messaggio parte dal tuo telefono o dalla tua posta. Come trattiamo i tuoi dati:{' '}
        <a href={withBase('/privacy')} className="link font-semibold text-navy">
          informativa privacy
        </a>
        .
      </p>
    </div>
  );
}
