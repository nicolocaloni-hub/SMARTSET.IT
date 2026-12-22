// Ogni strumento è una striscia del piano di lavorazione.
// Il colore segue la convenzione dello stripboard: INT/EST, GIORNO/NOTTE.
export type StripColor = 'white' | 'yellow' | 'blue' | 'green' | 'salmon' | 'beige';

export interface AppFeature {
  title: string;
  description: string;
}

export interface AppInfo {
  id: string;
  name: string;
  code: string;
  strip: StripColor;
  role: string;
  shortDescription: string;
  description: string;
  features: AppFeature[];
  url?: string;
  status: 'online' | 'soon';
  screenshots: string[];
}

export const stripClass: Record<StripColor, string> = {
  white: 'bg-white text-ink',
  yellow: 'bg-strip-yellow text-ink',
  blue: 'bg-strip-blue text-white',
  green: 'bg-strip-green text-white',
  salmon: 'bg-strip-salmon text-ink',
  beige: 'bg-strip-beige text-ink',
};

const shot = (n: number) => `/IMG-20260407-WA${n.toString().padStart(4, '0')}.jpg`;

export const appsData: AppInfo[] = [
  {
    id: 'docu-smart',
    name: 'Docu-SmartSet',
    code: 'INT · GIORNO',
    strip: 'white',
    role: 'Liberatorie e contratti',
    shortDescription: 'Gestione intelligente di liberatorie e contratti sul set.',
    description:
      'Digitalizza, fai firmare e archivia in modo sicuro tutti i documenti legali della produzione, direttamente dal set.',
    features: [
      { title: 'Firme digitali', description: 'Fai firmare liberatorie e contratti direttamente su tablet o smartphone.' },
      { title: 'Archivio in cloud', description: 'Tutti i documenti sono salvati in modo sicuro e accessibili ovunque.' },
      { title: 'Template pronti', description: 'Usa i modelli standard o carica i tuoi documenti personalizzati.' },
    ],
    url: 'https://docu-smartset.smart-set.it/',
    status: 'online',
    screenshots: [106, 103, 102, 104, 105].map(shot),
  },
  {
    id: 'plan-budget-pro',
    name: 'Plan Budget Pro',
    code: 'EST · GIORNO',
    strip: 'yellow',
    role: 'Budget e cashflow',
    shortDescription: 'Preventivazione e controllo costi per produzioni indipendenti, con Cashflow Daily.',
    description:
      'Budgeting stile Movie Magic, pensato per il telefono e per il mercato italiano. Con Cashflow Daily registri le uscite di ogni giornata e tieni sotto controllo ogni voce di spesa.',
    features: [
      { title: 'Top sheet dinamico', description: 'Visione d’insieme del budget aggiornata in tempo reale.' },
      { title: 'Gestione fringes', description: 'Calcolo automatico di tasse, contributi e oneri sociali.' },
      { title: 'Cashflow Daily', description: 'Entrate e uscite di ogni giornata di ripresa, con il saldo sempre in vista.' },
      { title: 'Export professionale', description: 'Esporta in PDF o Excel formattati per bandi e investitori.' },
    ],
    url: 'https://planbudgetpro.smart-set.it/',
    status: 'online',
    screenshots: [99, 98, 96, 97, 101].map(shot),
  },
  {
    id: 'smart-scheduling-pro',
    name: 'Smart Scheduling Pro',
    code: 'INT · NOTTE',
    strip: 'blue',
    role: 'Spoglio e piano di lavorazione',
    shortDescription: 'Piani di lavorazione visivi, ottimizzati con l’IA.',
    description:
      'Spoglia il copione, crea stripboard interattive e lascia che l’algoritmo ti suggerisca il piano di lavorazione più efficiente. Dentro trovi anche l’ODG giornaliero.',
    features: [
      { title: 'Spoglio automatico', description: 'Importa la sceneggiatura e identifica personaggi e fabbisogni.' },
      { title: 'Stripboard drag & drop', description: 'Riorganizza le scene con un’interfaccia fluida.' },
      { title: 'Ottimizzazione IA', description: 'Riduci i tempi morti e ottimizza i giorni degli attori.' },
      { title: 'ODG giornaliero', description: 'Compila l’ordine del giorno ed esportalo in PDF.' },
    ],
    url: 'https://schedulingpro.smart-set.it/',
    status: 'online',
    screenshots: [89, 90, 92, 87, 93].map(shot),
  },
  {
    id: 'rent-to-a-friend',
    name: 'Rent to a Friend',
    code: 'EST · NOTTE',
    strip: 'green',
    role: 'Attrezzatura fra privati',
    shortDescription: 'Prendi e presta attrezzatura audiovisiva fra privati.',
    description:
      'La piattaforma per noleggiare e prestare attrezzatura audiovisiva fra privati maggiorenni: annunci con foto, chat, prenotazioni, consegna e restituzione confermate, recensioni.',
    features: [
      { title: 'Annunci con foto', description: 'Pubblica la tua attrezzatura o trova quella che ti serve.' },
      { title: 'Chat e prenotazioni', description: 'Accordati direttamente e blocca le date del noleggio.' },
      { title: 'Consegna e recensioni', description: 'Conferma consegna e restituzione, poi lascia una recensione.' },
    ],
    url: 'https://rent-to-a-friend.it',
    status: 'online',
    screenshots: [],
  },
  {
    id: 'runset',
    name: 'RunSet',
    code: 'EST · ALBA',
    strip: 'salmon',
    role: 'Runner e trasporti',
    shortDescription: 'Runner, cast, troupe e set sulla stessa mappa, aggiornata in tempo reale.',
    description:
      'Coordina i trasporti della produzione da una mappa condivisa: assegni le persone ai runner, vedi chi è in viaggio e chi è stato recuperato. Il runner entra da un link, senza password.',
    features: [
      { title: 'Mappa in tempo reale', description: 'La posizione dei runner che la condividono, con persone e set sulla stessa mappa.' },
      { title: 'Recuperi confermati', description: 'Vicino alla persona assegnata il runner conferma il recupero con un tocco.' },
      { title: 'Avvisi rapidi', description: 'Traffico, imprevisti e arrivi segnalati alla produzione, anche con notifiche push.' },
      { title: 'Riepilogo di giornata', description: 'Recuperi, ritardi e chilometri per runner, da scaricare in CSV.' },
    ],
    url: 'https://runset.smart-set.it/',
    status: 'online',
    screenshots: [],
  },
  {
    id: 'locsetvr',
    name: 'LocSetVR',
    code: 'IN ARRIVO',
    strip: 'beige',
    role: 'Sopralluoghi a 360°',
    shortDescription: 'Esplora e organizza le location in realtà virtuale.',
    description:
      'Crea sopralluoghi virtuali a 360 gradi, prendi appunti nello spazio e condividi le location con il team senza tornare sul posto.',
    features: [
      { title: 'Tour a 360°', description: 'Naviga le location in modo immersivo dal browser.' },
      { title: 'Annotazioni spaziali', description: 'Aggiungi note, misure e riferimenti nello spazio 3D.' },
      { title: 'Condivisione', description: 'Invia il sopralluogo a regista e DOP con un link.' },
    ],
    status: 'soon',
    screenshots: [],
  },
];
