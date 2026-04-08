import { useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { appsData } from '../data/apps';
import { ExternalLink, CheckCircle2, PlayCircle, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AppDetail() {
  const { appId } = useParams();
  const app = appsData.find(a => a.id === appId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  let screenshots: string[] = [];
  if (app?.id === 'docu-smart') {
    screenshots = Array.from({ length: 7 }, (_, i) => `IMG-20260407-WA${(i + 102).toString().padStart(4, '0')}.jpg`);
  } else if (app?.id === 'plan-budget-pro') {
    screenshots = Array.from({ length: 7 }, (_, i) => `IMG-20260407-WA${(i + 95).toString().padStart(4, '0')}.jpg`);
  } else if (app?.id === 'smart-scheduling-pro') {
    screenshots = Array.from({ length: 11 }, (_, i) => `IMG-20260407-WA${(i + 84).toString().padStart(4, '0')}.jpg`);
  }

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [appId]);

  // Auto-play carousel
  useEffect(() => {
    if ((app?.id === 'docu-smart' || app?.id === 'plan-budget-pro' || app?.id === 'smart-scheduling-pro') && screenshots.length > 0) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % screenshots.length);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [app?.id, screenshots.length]);

  if (!app) {
    return <Navigate to="/" replace />;
  }

  if (app.comingSoon) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 pt-32 pb-24 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <app.icon size={40} className="text-cyan-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">{app.name}</h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              {app.description}
            </p>
            <div className="inline-block p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-cyan-600 mb-2">Lavori in corso 🚧</h3>
              <p className="text-slate-600">
                Questa applicazione è in fase di sviluppo e sarà disponibile a breve. 
                Resta sintonizzato per i prossimi aggiornamenti!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200 py-4 mt-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center">
              <app.icon size={20} className="text-cyan-600" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">{app.name}</h1>
          </div>
          <a 
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm"
          >
            Apri Web App <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* App Hero */}
      <section className="pt-20 pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-400/20 blur-[120px] rounded-full pointer-events-none mix-blend-multiply"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6 text-slate-900"
            >
              {app.name}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 leading-relaxed"
            >
              {app.description}
            </motion.p>
          </div>

          {/* App Showcase / Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative mx-auto max-w-5xl"
          >
            {app.id === 'docu-smart' || app.id === 'plan-budget-pro' || app.id === 'smart-scheduling-pro' ? (
              <div className="bg-white border border-slate-200 rounded-3xl shadow-xl p-6 md:p-10 flex flex-col items-center">
                <div className="relative w-full max-w-[300px] aspect-[9/19] bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-slate-800">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentImageIndex}
                      src={`/${screenshots[currentImageIndex]}`} 
                      alt={`Screenshot ${currentImageIndex + 1}`} 
                      className="absolute inset-0 w-full h-full object-cover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      onError={(e) => {
                        console.error(`Failed to load image: ${e.currentTarget.src}`);
                        // Fallback to a placeholder if the image fails to load
                        e.currentTarget.src = `https://picsum.photos/seed/${app.id}${currentImageIndex}/300/600`;
                      }}
                    />
                  </AnimatePresence>
                  
                  {/* Overlay gradient for dots visibility */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900/80 to-transparent z-10 pointer-events-none"></div>
                  
                  {/* Dots */}
                  <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
                    {screenshots.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'bg-cyan-400 w-6' : 'bg-white/50 w-2 hover:bg-white/80'}`}
                        aria-label={`Vai allo screenshot ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden flex items-center justify-center relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-50 to-transparent opacity-50"></div>
                <div className="text-center">
                  <app.icon size={64} className="mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-400 font-mono text-sm">Mockup Interfaccia {app.name}</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4 text-slate-900">Funzionalità Principali</h3>
            <p className="text-slate-600">Tutto quello che ti serve per lavorare al meglio.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {app.features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mb-6">
                  <CheckCircle2 size={24} className="text-cyan-600" />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorial Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-slate-900">Come funziona</h3>
            <p className="text-slate-600">Guarda il tutorial per scoprire tutte le potenzialità di {app.name}.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-video bg-slate-200 border border-slate-300 rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg"
          >
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/cinematech/1920/1080?blur=4')] bg-cover bg-center opacity-60 transition-opacity group-hover:opacity-70"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              {app.id !== 'runset' && app.id !== 'locsetvr' ? (
                <div className="bg-slate-900/80 backdrop-blur-md px-8 py-5 rounded-2xl flex flex-col items-center shadow-xl border border-slate-700/50">
                  <Clock size={36} className="text-cyan-400 mb-3" />
                  <span className="text-white font-semibold text-xl tracking-wide">Tutorial in arrivo</span>
                </div>
              ) : (
                <div className="w-20 h-20 bg-cyan-600/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <PlayCircle size={40} className="text-white ml-1" />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
