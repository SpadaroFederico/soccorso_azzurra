export interface Faq {
  q: string;
  a: string;
}

export interface Route {
  from: string;
  to: string;
  /** andata e ritorno (dialisi) */
  roundTrip?: boolean;
}

export interface ServiceData {
  id: 'dimissioni' | 'ricoveri' | 'trasferimenti' | 'italia-estero' | 'dialisi';
  path: string;
  /** nome breve: indice hero, nav, elenchi */
  name: string;
  /** metadato maiuscolo */
  kind: string;
  /** definizione breve (home) */
  short: string;
  /** H1 della pagina, con la parola chiave principale */
  h1: string[];
  lead: string;
  route: Route;
  meta: Array<[label: string, value: string]>;
  steps: [string, string, string];
  stepsText: [string, string, string];
  prepare: string[];
  /** paragrafi di approfondimento (H2 + testo) */
  sections: Array<{ h2: string; body: string[] }>;
  /** nota sobria (ricoveri: 112) */
  notice?: string;
  faqs: Faq[];
  whatsappText: string;
  schema: { name: string; serviceType: string; description: string };
}
