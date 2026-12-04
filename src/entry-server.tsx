import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { Seo } from './components/Seo';
import { PAGES, pageByPath, type PageKey } from './data/seo';
import { PAGE_FILES } from './pages/registry';
import { Home } from './pages/Home';
import { Foto } from './pages/Foto';
import { Dimissioni } from './pages/Dimissioni';
import { Ricoveri } from './pages/Ricoveri';
import { Trasferimenti } from './pages/Trasferimenti';
import { ItaliaEstero } from './pages/ItaliaEstero';
import { Dialisi } from './pages/Dialisi';
import { ServiziAssistenza } from './pages/ServiziAssistenza';
import { LavoraConNoi } from './pages/LavoraConNoi';
import { Privacy } from './pages/Privacy';
import { Cookie } from './pages/Cookie';
import type { ComponentType } from 'react';
import { TRANSPORT_SERVICES } from './data/services';
import { SERVIZI_FAQS } from './pages/ServiziAssistenza';
import { LAVORA_FAQS } from './pages/LavoraConNoi';
import { HOME_FAQS } from './data/faq';
import { SITE } from './data/site';

/** per prerender.mjs: llms.txt (FAQ e contatti dalle stesse fonti del sito) */
export { PAGES, PAGE_FILES, HOME_FAQS, SITE };

const PAGE_COMPONENTS: Record<PageKey, ComponentType> = {
  home: Home,
  foto: Foto,
  dimissioni: Dimissioni,
  ricoveri: Ricoveri,
  trasferimenti: Trasferimenti,
  'italia-estero': ItaliaEstero,
  dialisi: Dialisi,
  servizi: ServiziAssistenza,
  lavora: LavoraConNoi,
  privacy: Privacy,
  cookie: Cookie,
};

const PAGE_FAQS: Record<string, Array<{ q: string; a: string }>> = {
  '/servizi-e-assistenza': SERVIZI_FAQS,
  '/lavora-con-noi': LAVORA_FAQS,
  ...Object.fromEntries(TRANSPORT_SERVICES.map((s) => [s.path, s.faqs])),
};

export function render(path: string, siteUrl: string) {
  const page = pageByPath(path);
  const html = renderToString(
    <App path={path} Page={page ? PAGE_COMPONENTS[page.key] : undefined} />,
  );
  const head = page
    ? renderToStaticMarkup(<Seo page={page} site={siteUrl} faqs={PAGE_FAQS[path]} />)
    : '<title>Pagina non trovata | Soccorso Azzurra</title><meta name="robots" content="noindex" />';
  return { html, head };
}
