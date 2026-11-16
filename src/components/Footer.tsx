import { useRef, useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, ArrowRight, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { appsData } from '../data/apps';

const CONTACT_EMAIL = 'smartset.info00@gmail.com';

const COOLDOWN_MS = 60_000;

const fieldClass =
  'w-full border border-paper/40 bg-transparent px-3 py-2.5 text-paper placeholder:text-[#A9A49A] transition-colors focus:border-strip-yellow focus:outline-none';

export default function Footer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const lastSentAt = useRef(0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (website) return;
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (name.length > 100 || email.length > 254 || message.length > 2000) return;

    const wait = COOLDOWN_MS - (Date.now() - lastSentAt.current);
    if (wait > 0) {
      setStatus('error');
      setError(`Attendi ${Math.ceil(wait / 1000)} secondi prima di inviare un altro messaggio.`);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Senza chiavi EmailJS il messaggio non partirebbe: meglio dirlo che fingere l'invio.
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setError(`Il modulo non è attivo in questo momento. Scrivici a ${CONTACT_EMAIL}.`);
      return;
    }

    setStatus('sending');
    setError('');
    lastSentAt.current = Date.now();
    try {
      await emailjs.send(
        serviceId,
        templateId,
        { from_name: name, user_email: email, message, to_email: CONTACT_EMAIL },
        publicKey,
      );
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error('Invio email non riuscito:', err instanceof Error ? err.message : 'errore sconosciuto');
      setStatus('error');
      setError(`Il messaggio non è partito. Riprova tra poco o scrivici a ${CONTACT_EMAIL}.`);
    }
  };

  return (
    <footer id="contatti" className="scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.92]">
            Scrivici.
            <br />
            Ci sentiamo
            <br />
            prima del ciak.
          </h2>
          <p className="mt-6 max-w-[40ch] leading-relaxed text-[#CFCAC0]">
            Domande su un’app, una produzione da organizzare o un’idea da proporre: rispondiamo noi.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>
            <a
              href="https://www.instagram.com/_smartset_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline"
            >
              <Instagram size={16} aria-hidden /> @_smartset_
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm">
              Nome e cognome
              <input
                type="text"
                autoComplete="name"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={status === 'sending'}
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              Email
              <input
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="nome@produzione.it"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === 'sending'}
                className={fieldClass}
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm">
            Messaggio
            <textarea
              rows={5}
              maxLength={2000}
              placeholder="Sto preparando un corto a marzo e mi serve…"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (status === 'sent') setStatus('idle');
              }}
              required
              disabled={status === 'sending'}
              className={`${fieldClass} resize-y`}
            />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="press inline-flex items-center gap-2 bg-strip-yellow px-6 py-3 font-display text-xl font-bold text-ink disabled:cursor-wait"
            >
              {status === 'sending' && <Loader2 size={18} className="animate-spin" aria-hidden />}
              {status === 'sending' ? 'Invio in corso' : 'Invia messaggio'}
              {status !== 'sending' && <ArrowRight size={18} aria-hidden />}
            </button>
            <p aria-live="polite" className="text-sm">
              {status === 'sent' && <span className="text-strip-yellow">Messaggio inviato. Ti rispondiamo presto.</span>}
              {status === 'error' && <span className="text-strip-salmon">{error}</span>}
            </p>
          </div>
        </form>
      </div>

      <div className="border-t border-paper/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 text-sm sm:px-6 md:flex-row md:items-start md:justify-between">
          <nav aria-label="Strumenti" className="flex flex-wrap gap-x-5 gap-y-2">
            {appsData.map((app) => (
              <Link key={app.id} to={`/app/${app.id}`} className="text-[#CFCAC0] hover:text-paper hover:underline">
                {app.name}
              </Link>
            ))}
            <Link to="/documenti" className="text-[#CFCAC0] hover:text-paper hover:underline">
              Documenti
            </Link>
          </nav>
          <p className="text-[#A9A49A]">&copy; {new Date().getFullYear()} SmartSet</p>
        </div>
      </div>
    </footer>
  );
}
