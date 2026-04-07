import { Clapperboard, FileText, Calendar, Map, Wallet, Clock } from 'lucide-react';

export const appsData = [
  {
    id: 'docu-smart',
    name: 'Docu-SmartSet',
    icon: FileText,
    shortDescription: 'Gestione intelligente di liberatorie e contratti sul set.',
    description: 'La soluzione definitiva per digitalizzare, far firmare e archiviare in modo sicuro tutti i documenti legali della tua produzione direttamente dal set.',
    features: [
      { title: 'Firme Digitali', description: 'Fai firmare liberatorie e contratti direttamente su tablet o smartphone.' },
      { title: 'Archivio in Cloud', description: 'Tutti i documenti sono salvati in modo sicuro e accessibili ovunque.' },
      { title: 'Template Pronti', description: 'Usa i nostri modelli standard o carica i tuoi documenti personalizzati.' }
    ],
    url: 'https://docu-smartset.smart-set.it/'
  },
  {
    id: 'locsetvr',
    name: 'LocSetVR',
    icon: Map,
    shortDescription: 'Esplora e organizza le location in realtà virtuale.',
    description: 'Crea sopralluoghi virtuali a 360 gradi, prendi appunti spaziali e condividi le location con tutto il team senza dover tornare sul posto.',
    features: [
      { title: 'Tour a 360°', description: 'Naviga le location in modo immersivo dal tuo browser.' },
      { title: 'Annotazioni Spaziali', description: 'Aggiungi note, misure e riferimenti direttamente nello spazio 3D.' },
      { title: 'Condivisione Team', description: 'Invia il link del sopralluogo a regista e DOP in un clic.' }
    ],
    url: 'https://smartset.it/locsetvr',
    comingSoon: true
  },
  {
    id: 'runset',
    name: 'RunSet',
    icon: Clapperboard,
    shortDescription: 'Il motore del tuo set: ordini del giorno e comunicazioni.',
    description: 'Genera e distribuisci Ordini del Giorno (Call Sheet) interattivi, traccia le presenze e invia notifiche push a tutta la troupe.',
    features: [
      { title: 'Call Sheet Smart', description: 'Crea ODG dinamici che si aggiornano in tempo reale per tutti.' },
      { title: 'Notifiche Push', description: 'Avvisa istantaneamente la troupe di cambi di programma o meteo.' },
      { title: 'Tracciamento Orari', description: 'Registra ingressi, uscite e straordinari con facilità.' }
    ],
    url: 'https://smartset.it/runset',
    comingSoon: true
  },
  {
    id: 'plan-budget-pro',
    name: 'Plan budget pro',
    icon: Wallet,
    shortDescription: 'Preventivazione e controllo costi per produzioni indipendenti.',
    description: 'Un budgeting tool stile Movie Magic, mobile-first, pensato per il mercato italiano. Tieni sotto controllo ogni singola voce di spesa.',
    features: [
      { title: 'Top Sheet Dinamico', description: 'Visione d\'insieme del budget aggiornata in tempo reale.' },
      { title: 'Gestione Fringes', description: 'Calcolo automatico di tasse, contributi e oneri sociali.' },
      { title: 'Export Professionale', description: 'Esporta in PDF o Excel formattati per bandi e investitori.' }
    ],
    url: 'https://planbudgetpro.smart-set.it/'
  },
  {
    id: 'smart-scheduling-pro',
    name: 'Smart scheduling Pro',
    icon: Clock,
    shortDescription: 'Piani di lavorazione visivi e ottimizzati dall\'IA.',
    description: 'Spoglia il copione, crea stripboard interattive e lascia che il nostro algoritmo ti suggerisca il piano di lavorazione più efficiente.',
    features: [
      { title: 'Spoglio Automatico', description: 'Importa la sceneggiatura e identifica automaticamente personaggi e fabbisogni.' },
      { title: 'Stripboard Drag&Drop', description: 'Riorganizza le scene con un\'interfaccia fluida e intuitiva.' },
      { title: 'Ottimizzazione IA', description: 'Riduci i tempi morti e ottimizza i giorni degli attori.' }
    ],
    url: 'https://smartset.it/smartscheduling'
  }
];
