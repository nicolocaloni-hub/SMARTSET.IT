import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-slate-900 tracking-tight">Chi Siamo</h1>
          
          <div className="bg-white rounded-xl p-8 md:p-12 shadow-sm border border-slate-200 space-y-12">
            
            {/* Introduzione */}
            <section>
              <p className="text-xl md:text-2xl text-slate-800 leading-relaxed font-medium text-center font-[Arial]">
                Fare cinema è una magia che richiede un'organizzazione perfetta. Dietro ogni inquadratura, ogni ciak e ogni emozione sullo schermo, c'è una macchina complessa fatta di persone, tempo e risorse. SmartSet nasce per proteggere questa magia, eliminando il caos organizzativo e restituendo spazio alla creatività.
              </p>
            </section>

            {/* La nostra storia */}
            <section>
              <h2 className="text-2xl font-bold text-cyan-700 mb-4 flex items-center gap-2">
                La nostra storia
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed text-justify">
                L'idea di SmartSet non è nata in un laboratorio informatico, ma sul campo. Tutto ha avuto inizio durante il corso di Produzione e Finanza del <strong>Centro Sperimentale di Cinematografia</strong>. Vivendo in prima persona la realtà dei set indipendenti, la scintilla è scoccata di fronte a problemi fin troppo comuni: la confusione dei documenti sparsi tra mille cartelle, i ritardi accumulati per inefficienze comunicative, l'enorme spreco di carta e, soprattutto, di tempo prezioso. Ci siamo resi conto che il cinema indipendente aveva bisogno di strumenti all'altezza della sua ambizione.
              </p>
            </section>

            {/* La Mission */}
            <section className="bg-slate-50 p-6 md:p-8 rounded-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-cyan-700 mb-4">
                La nostra missione
              </h2>
              <p className="text-xl text-slate-700 leading-relaxed font-medium italic">
                "Rendere il cinema indipendente alla portata di tutti."
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mt-4">
                Vogliamo raggiungere questo obiettivo digitalizzando e semplificando i processi organizzativi. Offriamo a Registi, Aiuto Registi e Producer una suite di strumenti intuitivi e potenti, perché crediamo che la tecnologia debba essere un alleato invisibile che ti permette di concentrarti su ciò che conta davvero: raccontare la tua storia.
              </p>
            </section>

            {/* Il Founder */}
            <section>
              <h2 className="text-2xl font-bold text-cyan-700 mb-4">
                Chi c'è dietro SmartSet
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Sono Nicolò Caloni, un producer che si occupa della parte creativa e finanziaria, e che lavora nel mondo dei cortometraggi tramite il service di produzione "<a href="https://www.instagram.com/prismafilm.pf?igsh=ZG5pZGV0c2Z3Y2lq" target="_blank" rel="noopener noreferrer" className="text-blue-500 font-bold drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] hover:text-blue-400 transition-colors">PrismaFilm</a>". Dopo aver fatto esperienza pratica organizzando e producendo i miei progetti e quelli di giovani registi, ho vissuto sulla mia pelle le sfide e le frustrazioni della gestione di un set. Ho deciso così di unire la mia passione per il cinema con quella per la tecnologia e lo sviluppo software. SmartSet è il risultato di questa unione: ho creato esattamente gli strumenti che io per primo avrei voluto avere a disposizione sul set e che tuttora utilizzo.
              </p>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
