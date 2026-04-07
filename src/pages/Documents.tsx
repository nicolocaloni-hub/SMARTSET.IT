import { motion } from 'motion/react';
import { documentsData } from '../data/documents';
import { Download, FileText, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { downloadPDF } from '../utils/generatePDF';
import { liberatoriaTesto } from '../data/liberatoriaTesto';
import { contrattoAttoreTesto } from '../data/contrattoAttoreTesto';

export default function Documents() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownload = async (docId: string, docName: string) => {
    setDownloadingId(docId);
    try {
      let text = '';
      if (docId === 'liberatoria-immagine') {
        text = liberatoriaTesto;
      } else if (docId === 'contratto-attore') {
        text = contrattoAttoreTesto;
      }
      
      if (text) {
        await downloadPDF(text, docName, `${docId}.pdf`);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-2xl mb-6"
          >
            <FileText size={32} className="text-cyan-600" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-slate-900"
          >
            Libreria Documenti da Set
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Scarica liberatorie e contratti standard gratuiti per la tua produzione. 
            Tutti i documenti sono pronti all'uso e legalmente validi in Italia.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm"
        >
          <div className="divide-y divide-slate-100">
            {documentsData.map((doc, index) => {
              const Icon = doc.icon;
              return (
                <div key={doc.id} className="p-6 sm:p-8 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={24} className="text-slate-500" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">{doc.name}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-2">{doc.description}</p>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                      <span className="bg-slate-100 px-2 py-1 rounded-md">{doc.format}</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDownload(doc.id, doc.name)}
                    disabled={downloadingId === doc.id}
                    className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 hover:text-cyan-700 rounded-xl font-medium transition-all flex items-center justify-center gap-2 group shrink-0 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloadingId === doc.id ? (
                      <Loader2 size={18} className="animate-spin text-cyan-600" />
                    ) : (
                      <Download size={18} className="text-slate-400 group-hover:text-cyan-600 transition-colors" />
                    )}
                    <span>{downloadingId === doc.id ? 'Generazione...' : 'Scarica'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center text-sm text-slate-500"
        >
          <p>Nota: I documenti forniti sono modelli standard. Si consiglia sempre la revisione da parte di un consulente legale per casi specifici.</p>
        </motion.div>

      </div>
    </div>
  );
}
