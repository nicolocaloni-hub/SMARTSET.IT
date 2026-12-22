import { appsData } from './apps.ts';

export const SITE_URL = 'https://www.smart-set.it';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

// Fonte unica per titolo della scheda, HTML statico di ogni pagina e sitemap (vedi vite.config.ts).
export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'SmartSet · Strumenti per il set',
    description:
      'Web app per registi, aiuto registi e producer del cinema indipendente. Documenti, budget, piano di lavorazione, trasporti e attrezzatura, dal telefono.',
  },
  ...appsData.map((app) => ({
    path: `/app/${app.id}`,
    title: `${app.name}: ${app.role.toLowerCase()} · SmartSet`,
    description: app.shortDescription,
  })),
  {
    path: '/documenti',
    title: 'Liberatorie e contratti da set in PDF · SmartSet',
    description: 'Modelli gratuiti di liberatoria e contratto per la tua produzione, da scaricare in PDF e far firmare.',
  },
  {
    path: '/chi-siamo',
    title: 'Chi siamo · SmartSet',
    description: 'SmartSet nasce sui set indipendenti: gli strumenti che un producer voleva avere e che usa tuttora.',
  },
];

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Pagina non trovata · SmartSet',
  description: 'Questa pagina non esiste.',
};
