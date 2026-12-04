import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { inView } from 'motion';

interface Props {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** ritardo in secondi */
  delay?: number;
  /** porzione visibile prima di rivelare */
  amount?: number;
  children: ReactNode;
  id?: string;
}

/**
 * Reveal allo scroll, una sola volta per sezione.
 * Il tag è sempre renderizzato statico (identico lato server e client). Lo stato nascosto esiste solo
 * se <html> ha .js-reveal, aggiunta da uno script inline quando il movimento è consentito:
 * con reduced motion o senza JS il contenuto è subito visibile.
 * Quando l'elemento entra in vista riceve data-inview e la transizione CSS fa il resto
 * (comprese le linee di percorso .draw-path al suo interno).
 */
export function Reveal({ as: Tag = 'div', className, style, delay = 0, amount = 0.2, children, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains('js-reveal')) {
      el.setAttribute('data-inview', '');
      return;
    }
    return inView(
      el,
      () => {
        el.setAttribute('data-inview', '');
      },
      { amount, margin: '0px 0px -8% 0px' },
    );
  }, [amount]);

  const merged = delay ? ({ ...style, '--d': `${Math.round(delay * 1000)}ms` } as CSSProperties) : style;
  return (
    <Tag ref={ref} id={id} className={className ? `reveal ${className}` : 'reveal'} style={merged}>
      {children}
    </Tag>
  );
}
