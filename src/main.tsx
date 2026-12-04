import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './index.css';
import App, { normalizePath } from './App';
import { pageByPath } from './data/seo';
import { PAGE_LOADERS } from './pages/registry';
import { stripBase } from './lib/url';

declare global {
  interface Window {
    __hydrated?: boolean;
  }
}

const root = document.getElementById('root')!;
// il percorso con cui la pagina è stata pre-renderizzata: niente mismatch con slash finali o fallback
const path = root.dataset.path ?? stripBase(window.location.pathname);
const meta = pageByPath(normalizePath(path));
// la pagina si carica dal suo chunk (già in modulepreload nell'HTML) prima di idratare
const Page = meta ? await PAGE_LOADERS[meta.key]() : undefined;

hydrateRoot(
  root,
  <StrictMode>
    <App path={path} Page={Page} />
  </StrictMode>,
);
window.__hydrated = true;
