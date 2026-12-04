/**
 * Percorsi interni con la base di pubblicazione (Vite `base`, oggi "/": il sito sta alla radice del dominio).
 * Se un giorno il sito finisse in una sottocartella basta cambiare `base`. I percorsi dei dati (seo, services…) restano "/…": si convertono solo nei link.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => (path.startsWith('/') ? `${BASE}${path}` : path);

/** Percorso della pagina senza la base, per riconoscere la pagina corrente. */
export const stripBase = (path: string) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path);
