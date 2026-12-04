import { HOME_FAQS } from '../data/faq';
import { Faq } from '../sections/Faq';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { CallInfo } from '../sections/CallInfo';
import { Hygiene } from '../sections/Hygiene';
import { JoinUs } from '../sections/JoinUs';
import { Needs } from '../sections/Needs';
import { Reviews } from '../sections/Reviews';
import { Territory } from '../sections/Territory';

/**
 * Home dal file Figma (nodo 1:2): hero, Chi siamo con il carosello delle foto, "Scegli il tuo servizio", igiene,
 * "Cosa ci serve sapere quando chiami", "Dove operiamo", recensioni Google,
 * "Lavora con noi" con il bottone di candidatura, domande frequenti.
 */
export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Needs />
      <Hygiene />
      <CallInfo />
      <Territory />
      <Reviews />
      <JoinUs />
      <Faq items={HOME_FAQS} />
    </>
  );
}
