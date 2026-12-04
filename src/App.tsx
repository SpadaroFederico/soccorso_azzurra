import { LazyMotion, MotionConfig } from 'motion/react';
import { CookieNotice } from './components/CookieNotice';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { pageByPath } from './data/seo';
import type { ComponentType } from 'react';
import { withBase } from './lib/url';

// le feature di animazione (domAnimation) arrivano in un chunk separato: il bundle principale resta leggero
const loadFeatures = () => import('./lib/motion-features').then((r) => r.default);

export const normalizePath = (raw: string) => {
  let p = raw.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
};

function NotFound() {
  return (
    <section className="bg-white" aria-labelledby="page-title">
      <div className="wrap pt-12 pb-(--section-y)">
        <h1 id="page-title" className="t-h2 text-navy">
          Pagina non trovata
        </h1>
        <p className="t-lead mt-6 max-w-[44ch] text-muted">L’indirizzo che hai aperto non esiste. Torna alla home oppure chiamaci direttamente.</p>
        <a href={withBase('/')} className="btn btn-outline mt-8">
          Torna alla home
        </a>
      </div>
    </section>
  );
}

/** La pagina arriva già risolta: dal server con import statici, dal client dal suo chunk (pages/registry.ts) */
export default function App({ path, Page }: { path: string; Page?: ComponentType }) {
  const page = pageByPath(normalizePath(path));
  const Current = page && Page ? Page : NotFound;
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Header currentPath={page?.path ?? ''} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Current />
        </main>
        <Footer />
        <CookieNotice />
      </MotionConfig>
    </LazyMotion>
  );
}
