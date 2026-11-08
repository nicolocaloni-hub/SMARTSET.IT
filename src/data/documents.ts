import { liberatoriaTesto } from './liberatoriaTesto';
import { contrattoAttoreTesto } from './contrattoAttoreTesto';

export const documentsData = [
  {
    id: 'liberatoria-immagine',
    name: 'Liberatoria Troupe',
    description: 'Modello standard per la cessione dei diritti d’immagine e voce per attori e comparse.',
    format: 'PDF',
    text: liberatoriaTesto,
  },
  {
    id: 'contratto-attore',
    name: 'Contratto Attori Principali',
    description: 'Contratto standard per le prestazioni professionali di attore in una produzione audiovisiva.',
    format: 'PDF',
    text: contrattoAttoreTesto,
  },
];
