import { Img, LOGO } from './Img';
import { cn } from '../lib/cn';

/**
 * Logo fedele: il badge circolare ritagliato da logo.jpg (scripts/logo-parts.mjs).
 * Il nome accanto è testo del sito, non un ridisegno del marchio.
 */
export function Logo({ className, size = 44, priority = false, decorative = false }: { className?: string; size?: number; priority?: boolean; decorative?: boolean }) {
  return (
    <Img
      asset={LOGO}
      priority={priority}
      sizes={`${size}px`}
      alt={decorative ? '' : LOGO.alt}
      className={cn('rounded-full', className)}
      style={{ width: size, height: size }}
    />
  );
}
