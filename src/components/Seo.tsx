/**
 * Meta e JSON-LD di ogni pagina. Renderizzato con renderToStaticMarkup da scripts/prerender.mjs
 * dentro il <head> dell'HTML statico (non fa parte dell'albero idratato).
 * I campi [DA FORNIRE] restano fuori dallo schema (known) finché il cliente non li fornisce (DA-COMPLETARE.md).
 */
import { known, SITE } from '../data/site';
import { HOME_FAQS } from '../data/faq';
import { CARE } from '../data/care';
import { TRANSPORT_SERVICES } from '../data/services';
import { GOOGLE_RATING } from '../data/reviews';
import type { PageMeta } from '../data/seo';
import type { Faq, ServiceData } from '../data/types';

/** Dove lavoriamo (cliente, 14/11/2026): la provincia, la regione, l'Italia; l'estero per i trasferimenti lunghi */
const AREA = [
  { '@type': 'AdministrativeArea', name: 'Provincia di Taranto' },
  ...['Taranto', 'Grottaglie', 'Martina Franca', 'Manduria'].map((name) => ({ '@type': 'City', name })),
  { '@type': 'AdministrativeArea', name: 'Puglia' },
  { '@type': 'Country', name: 'Italia' },
];

function business(site: string) {
  const id = `${site}/#soccorso-azzurra`;
  return {
    '@type': 'MedicalBusiness',
    '@id': id,
    name: SITE.name,
    foundingDate: '2006',
    description:
      'Ambulanza privata con sede a Grottaglie (TA): dimissioni, ricoveri, trasferimenti tra strutture, trasporto dializzati, trasporti in tutta Italia e all’estero, 24 ore su 24.',
    url: `${site}/`,
    telephone: SITE.phone.intl,
    email: SITE.email,
    image: `${site}/og.jpg`,
    logo: `${site}/img/logo-badge-512.png`,
    // la scheda Google (recensioni): lega il sito al profilo dell'attività per Google e per gli assistenti con IA
    hasMap: GOOGLE_RATING.href,
    sameAs: [GOOGLE_RATING.href],
    knowsLanguage: 'it',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone.intl,
      email: SITE.email,
      contactType: 'prenotazioni',
      availableLanguage: ['Italian'],
      areaServed: 'IT',
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: known(SITE.legal.indirizzo),
      addressLocality: SITE.city,
      postalCode: SITE.postalCode,
      addressRegion: SITE.province,
      addressCountry: 'IT',
    },
    areaServed: AREA,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servizi di Soccorso Azzurra',
      itemListElement: [
        ...TRANSPORT_SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.schema.name, url: `${site}${s.path}` } })),
        ...CARE.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.name, url: `${site}/servizi-e-assistenza` } })),
      ],
    },
  };
}

const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const service = (s: ServiceData, site: string) => ({
  '@type': 'Service',
  name: s.schema.name,
  serviceType: s.schema.serviceType,
  description: s.schema.description,
  url: `${site}${s.path}`,
  provider: { '@id': `${site}/#soccorso-azzurra` },
  areaServed:
    s.id === 'italia-estero'
      ? [{ '@type': 'Country', name: 'Italia' }]
      : AREA,
});

export function buildGraph(page: PageMeta, site: string, extraFaqs?: Faq[]) {
  const url = page.path === '/' ? `${site}/` : `${site}${page.path}`;
  const graph: unknown[] = [business(site)];
  if (page.key === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${site}/#sito`, url: `${site}/`, name: SITE.name, inLanguage: 'it-IT' });
    graph.push(faqPage(HOME_FAQS));
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    });
    const s = TRANSPORT_SERVICES.find((x) => x.path === page.path);
    if (s) graph.push(service(s, site));
    if (extraFaqs?.length) graph.push(faqPage(extraFaqs));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function Seo({ page, site, faqs }: { page: PageMeta; site: string; faqs?: Faq[] }) {
  const url = page.path === '/' ? `${site}/` : `${site}${page.path}`;
  const og = `${site}/og.jpg`;
  const json = JSON.stringify(buildGraph(page, site, faqs)).replace(/</g, '\\u003c');
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={og} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Ambulanze di Soccorso Azzurra a Grottaglie" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={og} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  );
}
