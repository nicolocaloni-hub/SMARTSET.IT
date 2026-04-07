import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Send, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    
    // Simulate sending email to smartset.info00@gmail.com
    setName('');
    setMessage('');
    setIsSent(true);
    
    setTimeout(() => {
      setIsSent(false);
    }, 5000);
  };

  return (
    <footer id="footer" className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 mb-4 block">
              SmartSet
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              La suite di strumenti definitivi per digitalizzare e semplificare l'organizzazione sui set cinematografici indipendenti.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/_smartset_?igsh=MXA1YWN5ZnFlejJsbA==" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Le App</h3>
            <ul className="space-y-3">
              <li><Link to="/app/docu-smart" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Docu-SmartSet</Link></li>
              <li><Link to="/app/locsetvr" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">LocSetVR</Link></li>
              <li><Link to="/app/runset" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">RunSet</Link></li>
              <li><Link to="/app/plan-budget-pro" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Plan budget pro</Link></li>
              <li><Link to="/app/smart-scheduling-pro" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Smart scheduling Pro</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Risorse</h3>
            <ul className="space-y-3">
              <li><Link to="/documenti" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Libreria Documenti</Link></li>
              <li><a href="#" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">Supporto</a></li>
              <li><a href="#" className="text-slate-600 hover:text-cyan-600 text-sm transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-slate-900 font-semibold mb-4">Contattaci</h3>
            <p className="text-slate-600 text-sm mb-4">
              Hai domande? Inviaci un messaggio.
            </p>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Nome e Cognome" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                style={{ width: '186.5px', height: '35px', paddingLeft: '14px', marginTop: '0px', marginLeft: '-11px' }}
              />
              <div className="relative flex items-start gap-2" style={{ marginLeft: '-21px' }}>
                <textarea 
                  placeholder={isSent ? "Messaggio inviato con successo!" : "Il tuo messaggio..."}
                  value={isSent ? "" : message}
                  onChange={(e) => setMessage(e.target.value)}
                  required={!isSent}
                  disabled={isSent}
                  rows={3}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-4 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none ${isSent ? 'text-green-600 placeholder:text-green-600 border-green-200 bg-green-50' : ''}`}
                  style={{ paddingRight: '2px', marginLeft: '11px', marginRight: '-74px', paddingBottom: '72px', paddingTop: '8px', marginBottom: '10px', marginTop: '-1px', paddingLeft: '10px', height: '147px', width: '189.5px' }}
                />
                <button 
                  type="submit" 
                  disabled={isSent}
                  className="mt-1 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
                  style={{ marginTop: '150px', paddingBottom: '8px', marginRight: '-7px', paddingRight: '12px', marginBottom: '-73px', marginLeft: '9px', paddingTop: '7px', paddingLeft: '13px', height: '35px', width: '52px' }}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ marginLeft: '-1px', marginTop: '8px', paddingTop: '13px', marginRight: '11px' }}>
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} SmartSet. Tutti i diritti riservati.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-800 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-800 text-sm transition-colors">Termini di Servizio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
