/**
 * Cloudflare Pages Function: un solo indirizzo per Google.
 *
 * - www.soccorsoazzurra.it e http:// → 301 su https://soccorsoazzurra.it, stesso percorso e parametri
 *   (così non serve una Redirect Rule nel pannello di Cloudflare);
 * - *.pages.dev (indirizzo tecnico del progetto e anteprime dei rami) → X-Robots-Tag: noindex,
 *   così Search Console non trova copie del sito. Le pagine restano visibili per le prove.
 *
 * Gira solo sulle pagine e sui file di testo: immagini, font e script sono esclusi in dist/_routes.json
 * (generato da scripts/prerender.mjs), per non consumare richieste delle Functions.
 */
const APEX = 'soccorsoazzurra.it';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);

  if (url.hostname === `www.${APEX}` || (url.hostname === APEX && url.protocol === 'http:')) {
    url.hostname = APEX;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }

  const response = await next();
  if (url.hostname.endsWith('.pages.dev')) {
    const copy = new Response(response.body, response);
    copy.headers.set('X-Robots-Tag', 'noindex');
    return copy;
  }
  return response;
}
