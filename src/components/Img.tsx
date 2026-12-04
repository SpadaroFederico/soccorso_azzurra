import type { ImgHTMLAttributes } from 'react';
import { withBase } from '../lib/url';

export interface Asset {
  slug: string;
  width: number;
  height: number;
  alt: string;
  /** varianti generate dagli script: [suffisso, larghezza] dal più grande */
  variants: Array<[suffix: string, width: number]>;
  /** foto di Soccorso Azzurra: può portare la cornice con il logo (le foto d’archivio mai) */
  own?: boolean;
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height' | 'alt'> & {
  asset: Asset;
  alt?: string;
  /** immagine above-the-fold: eager + fetchpriority high */
  priority?: boolean;
  sizes?: string;
};

/**
 * <img> reale (niente canvas, niente background) con srcset WebP generato dagli script.
 */
export function Img({ asset, alt, priority = false, sizes = '100vw', loading, ...rest }: Props) {
  const base = withBase(`/img/${asset.slug}`);
  const srcSet = asset.variants.map(([suffix, w]) => `${base}${suffix}.webp ${w}w`).join(', ');
  return (
    <img
      src={`${base}${asset.variants[0][0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={alt ?? asset.alt}
      loading={priority ? 'eager' : (loading ?? 'lazy')}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      {...rest}
    />
  );
}

/** Il logo originale, ritaglio circolare fedele (scripts/logo-parts.mjs) */
export const LOGO: Asset = {
  slug: 'logo-badge',
  width: 720,
  height: 720,
  alt: 'Soccorso Azzurra, servizio ambulanza',
  variants: [
    ['', 720],
    ['-md', 360],
    ['-sm', 192],
    ['-xs', 112],
  ],
};
