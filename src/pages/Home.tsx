import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { appsData } from '../data/apps';
import { ArrowRight, Play } from 'lucide-react';
import { useEffect } from 'react';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-cyan-500/30">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400/20 rounded-full blur-[120px] mix-blend-multiply"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-400/20 rounded-full blur-[150px] mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
          
          {/* Placeholder for 3D Animation/Video */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/80 to-slate-50 z-10"></div>
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900">
              Il set cinematografico, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">
                finalmente digitale.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              La suite di strumenti definitivi per Registi, Aiuto Registi e Producer. 
              Semplifica l'organizzazione, riduci gli sprechi e concentrati sulla creatività.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#apps" 
                className="w-full sm:w-auto px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 flex items-center justify-center gap-2"
              >
                Scopri le App <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-20 bg-white border-y border-slate-200" style={{ height: '744.5px', marginTop: '28px' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
                Che cos'è <span className="text-cyan-600">SmartSet</span>?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                SmartSet è l'ecosistema digitale nato per rivoluzionare il modo in cui vengono gestiti i set cinematografici indipendenti. Dimentica i fogli di carta volanti, le email perse e le incomprensioni: abbiamo racchiuso tutto ciò che serve in un'unica suite intuitiva.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">A cosa serve?</h3>
                  <p className="text-slate-600">
                    Serve a centralizzare e snellire ogni aspetto della produzione: dalla firma dei contratti alla creazione degli ordini del giorno, fino alla gestione del budget e dei piani di lavorazione.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">A chi si rivolge?</h3>
                  <p className="text-slate-600">
                    È pensato per <strong>Registi</strong>, <strong>Aiuto Registi</strong>, <strong>Producer</strong> e per tutta la troupe che desidera lavorare in modo più efficiente, riducendo lo stress e gli imprevisti sul set.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-100 to-blue-50 rounded-3xl transform rotate-3 scale-105"></div>
              <img 
                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1000" 
                alt="Troupe cinematografica al lavoro sul set" 
                className="relative z-10 rounded-3xl shadow-xl object-cover h-[500px] w-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Apps Section */}
      <section id="apps" className="py-32 relative z-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Le Nostre Applicazioni</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Cinque strumenti specializzati, progettati da chi fa cinema per chi fa cinema.
              Tutto ciò che serve per gestire il tuo set in modo impeccabile.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appsData.map((app, index) => {
              const Icon = app.icon;
              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`${index === 3 || index === 4 ? 'lg:col-span-1.5' : ''}`}
                >
                  <Link 
                    to={`/app/${app.id}`}
                    className="group block h-full bg-white border border-slate-200 hover:border-cyan-300 rounded-3xl p-8 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 relative overflow-hidden"
                  >
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/0 to-cyan-50/0 group-hover:from-cyan-50 group-hover:to-transparent transition-all duration-500"></div>
                    
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-cyan-50 transition-all duration-300">
                      <Icon size={28} className="text-slate-600 group-hover:text-cyan-600 transition-colors" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-cyan-600 transition-colors">
                      {app.name}
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {app.shortDescription}
                    </p>
                    
                    <div className="flex items-center text-sm font-medium text-cyan-600 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      Scopri di più <ArrowRight size={16} className="ml-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
