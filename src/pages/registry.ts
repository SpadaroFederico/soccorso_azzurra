/**
 * Caricatori delle pagine: ogni pagina è un chunk separato, così il bundle principale contiene solo
 * React, Motion e il guscio (header, footer, barra). main.tsx carica la pagina giusta prima di idratare;
 * scripts/prerender.mjs aggiunge il modulepreload del chunk nell'HTML.
 */
import type { ComponentType } from 'react';
import type { PageKey } from '../data/seo';

type Loader = () => Promise<ComponentType>;

export const PAGE_LOADERS: Record<PageKey, Loader> = {
  home: () => import('./Home').then((m) => m.Home),
  foto: () => import('./Foto').then((m) => m.Foto),
  dimissioni: () => import('./Dimissioni').then((m) => m.Dimissioni),
  ricoveri: () => import('./Ricoveri').then((m) => m.Ricoveri),
  trasferimenti: () => import('./Trasferimenti').then((m) => m.Trasferimenti),
  'italia-estero': () => import('./ItaliaEstero').then((m) => m.ItaliaEstero),
  dialisi: () => import('./Dialisi').then((m) => m.Dialisi),
  servizi: () => import('./ServiziAssistenza').then((m) => m.ServiziAssistenza),
  lavora: () => import('./LavoraConNoi').then((m) => m.LavoraConNoi),
  privacy: () => import('./Privacy').then((m) => m.Privacy),
  cookie: () => import('./Cookie').then((m) => m.Cookie),
};

/** file sorgente di ogni pagina: serve al prerender per trovare il chunk nel manifest di Vite */
export const PAGE_FILES: Record<PageKey, string> = {
  home: 'src/pages/Home.tsx',
  foto: 'src/pages/Foto.tsx',
  dimissioni: 'src/pages/Dimissioni.tsx',
  ricoveri: 'src/pages/Ricoveri.tsx',
  trasferimenti: 'src/pages/Trasferimenti.tsx',
  'italia-estero': 'src/pages/ItaliaEstero.tsx',
  dialisi: 'src/pages/Dialisi.tsx',
  servizi: 'src/pages/ServiziAssistenza.tsx',
  lavora: 'src/pages/LavoraConNoi.tsx',
  privacy: 'src/pages/Privacy.tsx',
  cookie: 'src/pages/Cookie.tsx',
};
