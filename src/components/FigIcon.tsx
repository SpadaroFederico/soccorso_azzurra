import type { CSSProperties } from 'react';
import { cn } from '../lib/cn';

/** Asset Figma a colore fisso: <img> decorativa con le dimensioni del design */
export function FigImg({ src, size, width, height, className }: { src: string; size?: number; width?: number; height?: number; className?: string }) {
  return <img src={src} alt="" aria-hidden="true" width={width ?? size} height={height ?? size} className={cn('shrink-0', className)} />;
}

/**
 * Asset Figma il cui colore dipende dallo stato (tab attivo/inattivo): il file SVG, intatto, fa da maschera
 * e il colore è currentColor.
 */
export function MaskIcon({ src, size, className }: { src: string; size: number; className?: string }) {
  const style: CSSProperties = {
    width: size,
    height: size,
    WebkitMask: `url("${src}") center / contain no-repeat`,
    mask: `url("${src}") center / contain no-repeat`,
    backgroundColor: 'currentColor',
  };
  return <span aria-hidden="true" className={cn('inline-block shrink-0', className)} style={style} />;
}
