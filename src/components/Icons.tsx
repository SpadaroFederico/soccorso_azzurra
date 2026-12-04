/**
 * Poche icone lineari e sottili, coerenti con il tratto del logo. Inline per non caricare librerie.
 * Sempre decorative (aria-hidden): il nome accessibile lo dà il testo accanto.
 */
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  style: { flexShrink: 0, maxWidth: 'none' },
  focusable: false,
};

export const PhoneIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.8 1.8 0 0 1-1.9 1.8C10.4 20.3 3.7 13.6 3.2 5.4A1.8 1.8 0 0 1 5 3.5Z" />
  </svg>
);

export const ChatIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z" />
    <path d="M9 10.2c.4 1.7 1.9 3.3 3.8 3.9l1.1-1.1 1.8.8" />
  </svg>
);

export const InfoIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.2M12 7.8v.1" />
  </svg>
);

export const ChevronIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const CheckIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.2}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const MailIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
  </svg>
);

export const CopyIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
    <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
  </svg>
);

/** stella piena (recensioni) */
export const StarIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
    <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" />
  </svg>
);

/** virgolette di apertura (recensioni) */
export const QuoteIcon = ({ className = 'size-8' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
    <path d="M6 24.5c-1.6-1.7-2.5-3.6-2.5-6.7 0-5.4 3.8-10.3 9.3-12.7l1.4 2.1c-5.1 2.8-6.1 6.4-6.5 8.7.8-.4 1.9-.6 3-.5 2.8.3 5 2.6 5 5.5a5.5 5.5 0 0 1-5.5 5.5C8.5 26.4 7 25.6 6 24.5Zm14.7 0c-1.6-1.7-2.5-3.6-2.5-6.7 0-5.4 3.8-10.3 9.3-12.7l1.4 2.1c-5.1 2.8-6.1 6.4-6.5 8.7.8-.4 1.9-.6 3-.5 2.8.3 5 2.6 5 5.5a5.5 5.5 0 0 1-5.5 5.5c-1.7 0-3.2-.8-4.2-1.9Z" />
  </svg>
);
