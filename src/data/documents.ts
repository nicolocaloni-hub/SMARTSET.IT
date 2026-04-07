import { FileText, FileBadge, FileSignature, FileImage } from 'lucide-react';

export const documentsData = [
  {
    id: 'liberatoria-immagine',
    name: 'Liberatoria Immagine (Maggiorenni)',
    description: 'Modello standard per la cessione dei diritti d\'immagine per attori e comparse maggiorenni.',
    icon: FileImage,
    format: 'PDF / Word',
    size: '124 KB'
  },
  {
    id: 'liberatoria-minori',
    name: 'Liberatoria Immagine (Minorenni)',
    description: 'Liberatoria con firma dei genitori o tutori legali per l\'impiego di minori sul set.',
    icon: FileSignature,
    format: 'PDF / Word',
    size: '145 KB'
  },
  {
    id: 'location-agreement',
    name: 'Location Agreement',
    description: 'Contratto per l\'utilizzo di spazi privati come location cinematografiche.',
    icon: FileText,
    format: 'PDF / Word',
    size: '210 KB'
  },
  {
    id: 'nda',
    name: 'Accordo di Riservatezza (NDA)',
    description: 'Non-Disclosure Agreement per proteggere la sceneggiatura e le informazioni riservate del progetto.',
    icon: FileBadge,
    format: 'PDF / Word',
    size: '118 KB'
  },
  {
    id: 'product-placement',
    name: 'Contratto Product Placement',
    description: 'Accordo per l\'inserimento di marchi e prodotti commerciali all\'interno dell\'opera.',
    icon: FileText,
    format: 'PDF / Word',
    size: '180 KB'
  }
];
