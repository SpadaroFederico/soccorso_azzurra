import { SITE, whatsappHref } from '../data/site';
import { cn } from '../lib/cn';
import { ChatIcon, InfoIcon, MailIcon, PhoneIcon } from './Icons';

/** Segnale "attivi adesso": l'unico dettaglio vivo del sito */
export function LiveStatus({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 font-display text-[0.95rem] font-semibold [font-stretch:108%]', tone === 'dark' ? 'text-white' : 'text-ink', className)}>
      <span className="live-dot" aria-hidden="true" />
      Attivi adesso, {SITE.hours}
    </p>
  );
}

/** L'elemento audace: il numero, grande e tipografico, cliccabile */
export function BigPhone({ tone = 'light', className, size }: { tone?: 'light' | 'dark'; className?: string; size?: string }) {
  return (
    <a
      href={SITE.phone.href}
      className={cn(
        't-phone inline-block no-underline transition-colors duration-300',
        tone === 'dark' ? 'text-white hover:text-amber-soft' : 'text-navy hover:text-navy-letter',
        className,
      )}
      style={size ? { fontSize: size } : undefined}
    >
      <span className="sr-only">Chiama Soccorso Azzurra al </span>
      {SITE.phone.display}
    </a>
  );
}

export function CallButton({ className, label = 'Chiama ora', large = false }: { className?: string; label?: string; large?: boolean }) {
  return (
    <a href={SITE.phone.href} className={cn('btn btn-call', large && 'btn-lg', className)}>
      <PhoneIcon className="size-5" />
      {label}
      <span className="sr-only"> il {SITE.phone.display}</span>
    </a>
  );
}

export function WhatsAppButton({
  className,
  label = 'Scrivici su WhatsApp',
  text,
  large = false,
}: {
  className?: string;
  label?: string;
  text?: string;
  large?: boolean;
}) {
  return (
    <a href={whatsappHref(text)} target="_blank" rel="noopener" className={cn('btn btn-wa', large && 'btn-lg', className)}>
      <ChatIcon className="size-5" />
      {label}
      <span className="sr-only"> (si apre WhatsApp)</span>
    </a>
  );
}

/** Avvertenza obbligatoria: servizio privato e programmato, non sostituisce il 112 */
export function EmergencyNote({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={cn('flex items-start gap-2.5 text-base', tone === 'dark' ? 'text-muted-dark' : 'text-muted', className)}>
      <InfoIcon className="mt-0.5 size-5 shrink-0" />
      <span>
        Siamo un servizio privato, su prenotazione.{' '}
        <strong className={cn('font-semibold', tone === 'dark' ? 'text-white' : 'text-ink')}>{SITE.emergency}</strong>
      </span>
    </p>
  );
}

/** Email del servizio, come testo con link (cliente, 14/11/2026). I bottoni restano Chiama e WhatsApp. */
export function EmailLine({ className }: { className?: string }) {
  return (
    <p className={cn('flex items-center gap-2.5 text-base text-muted', className)}>
      <MailIcon className="size-5 shrink-0" />
      <span>
        Oppure scrivi a{' '}
        <a href={`mailto:${SITE.email}`} className="link font-semibold break-all text-ink">
          {SITE.email}
        </a>
      </span>
    </p>
  );
}
