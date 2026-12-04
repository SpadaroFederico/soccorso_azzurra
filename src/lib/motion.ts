import type { CSSProperties } from 'react';

/** Curva "calma": partenza decisa, arrivo morbido. Uguale a --ease-out-expo in index.css */
export const EASE = [0.22, 1, 0.36, 1] as const;

interface From {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
}

/**
 * Coreografia d'ingresso della hero, stessa API di Nausicaa: enter(delay, from).
 * Restituisce classe + variabili CSS: l'animazione è in CSS (keyframes `enter` in index.css)
 * perché la pagina è pre-renderizzata e l'ingresso deve partire prima dell'idratazione.
 * Con reduced motion la classe non anima: l'elemento è subito visibile.
 * Il terzo argomento sono le classi dell'elemento (lo spread sostituisce className).
 */
export function enter(delay: number, from: From = {}, className = ''): { className: string; style: CSSProperties } {
  const style: Record<string, string> = { '--d': `${Math.round(delay * 1000)}ms` };
  if (from.x !== undefined) style['--fx'] = `${from.x}px`;
  if (from.y !== undefined) style['--fy'] = `${from.y}px`;
  if (from.rotate !== undefined) style['--fr'] = `${from.rotate}deg`;
  if (from.scale !== undefined) style['--fs'] = String(from.scale);
  return { className: className ? `enter ${className}` : 'enter', style: style as CSSProperties };
}

/** ritardo CSS per elementi in sequenza (righe del titolo, reveal) */
export const delayVar = (seconds: number) => ({ '--d': `${Math.round(seconds * 1000)}ms` }) as CSSProperties;
