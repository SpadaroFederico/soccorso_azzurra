/**
 * Cloudflare Pages Function: un solo indirizzo per Google, e nessun noindex sugli indirizzi che Search Console può vedere.
 *
 * - www.soccorsoazzurra.it, http:// e l'indirizzo tecnico del progetto (soccorso-azzurra.pages.dev)
 *   → 301 su https://soccorsoazzurra.it, stesso percorso e parametri (niente Redirect Rule nel pannello);
 * - anteprime dei singoli deploy e dei rami (<id>.soccorso-azzurra.pages.dev) → X-Robots-Tag: noindex,
 *   restano visibili per le prove ma fuori da Google.
 *
 * Gira solo sulle pagine e sui file di testo: immagini, font e script sono esclusi in dist/_routes.json
 * (generato da scripts/prerender.mjs), per non consumare richieste delle Functions.
 */
const APEX = 'soccorsoazzurra.it';
const PAGES_HOST = 'soccorso-azzurra.pages.dev';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const host = url.hostname;

  if (host === `www.${APEX}` || host === PAGES_HOST || (host === APEX && url.protocol === 'http:')) {
    url.hostname = APEX;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }

  const response = await next();
  if (host.endsWith('.pages.dev')) {
    const copy = new Response(response.body, response);
    copy.headers.set('X-Robots-Tag', 'noindex');
    return copy;
  }
  return response;
}
