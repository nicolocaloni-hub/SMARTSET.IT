import { FileText, FileImage } from 'lucide-react';

export const documentsData = [
  {
    id: 'liberatoria-immagine',
    name: 'Liberatoria Troupe',
    description: 'Modello standard per la cessione dei diritti d\'immagine e voce per attori e comparse.',
    icon: FileImage,
    format: 'PDF',
    size: 'Generato al volo'
  },
  {
    id: 'contratto-attore',
    name: 'Contratto Attori Principali',
    description: 'Contratto standard per le prestazioni professionali di attore in una produzione audiovisiva.',
    icon: FileText,
    format: 'PDF',
    size: 'Generato al volo'
  }
];
