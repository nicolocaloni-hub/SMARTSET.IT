import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { appsData, stripClass, type AppInfo } from '../data/apps';
import { documentsData } from '../data/documents';
import PhoneShots from '../components/PhoneShots';
import DocStrip from '../components/DocStrip';

const onlineCount = appsData.filter((a) => a.status === 'online').length;

function Strip({ app, index, open, onToggle }: { app: AppInfo; index: number; open: boolean; onToggle: () => void }) {
  const panelId = `striscia-${app.id}`;
  const soon = app.status === 'soon';
  // Il telefono si monta alla prima apertura e resta, così la chiusura anima tutto il pannello.
  const [seen, setSeen] = useState(false);
  if (open && !seen) setSeen(true);

  return (
    <li className="strip-enter" style={{ animationDelay: `${120 + index * 70}ms` }}>
      <div
        className={`${stripClass[app.strip]} border border-ink transition-transform duration-200 ease-[var(--ease-out-strong)] ${
          open ? 'translate-x-0' : 'hover:translate-x-1.5'
        }`}
      >
        <div className="flex items-stretch">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="grid min-w-0 flex-1 grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-3 text-left sm:grid-cols-[2.75rem_minmax(0,1fr)_auto_auto] sm:px-4"
          >
            <span className="font-mono text-xs tabular">{String(index + 1).padStart(2, '0')}</span>
            <span className="min-w-0">
              <span className="font-display block truncate text-[1.375rem] font-bold leading-none sm:text-[2rem]">
                {app.name}
              </span>
              <span className="mt-1 block text-[13px] leading-tight">{app.role}</span>
              <span className="mt-1 block whitespace-nowrap font-mono text-[10px] sm:hidden">{app.code}</span>
            </span>
            <span className="hidden font-mono text-[11px] sm:block">{app.code}</span>
            <ChevronDown
              size={20}
              aria-hidden
              className={`transition-transform duration-300 ease-[var(--ease-out-strong)] ${open ? 'rotate-180' : ''}`}
            />
          </button>
          {!soon && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Apri ${app.name}`}
              className="flex items-center gap-1 border-l border-current/25 px-3 text-sm font-medium decoration-2 underline-offset-4 hover:underline sm:px-4"
            >
              <span className="hidden sm:inline">Apri</span> <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
        </div>

        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-strong)] ${
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden" inert={!open}>
            <div className="flex flex-col gap-6 border-t border-current/25 px-3 pb-5 pt-4 sm:flex-row sm:px-4 sm:pl-[4.25rem]">
              <div className="min-w-0 flex-1">
                <p className="max-w-[58ch] text-[15px] leading-relaxed">{app.description}</p>
                <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {app.features.map((f) => (
                    <li key={f.title} className="border-t border-current/25 pt-2">
                      <span className="font-medium">{f.title}.</span> {f.description}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  {soon ? (
                    <span className="font-display text-xl font-bold">In lavorazione, disponibile a breve</span>
                  ) : (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium text-paper"
                    >
                      Apri {app.name} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                  <Link to={`/app/${app.id}`} className="inline-flex items-center gap-1 text-sm font-medium underline">
                    Scheda completa <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </div>
              {seen && (
                <PhoneShots
                  shots={app.screenshots}
                  name={app.name}
                  paused={!open}
                  className="w-[150px] self-center sm:w-[170px] sm:self-start"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  const location = useLocation();
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const online = appsData.filter((a) => a.status === 'online');
  const soon = appsData.filter((a) => a.status === 'soon');

  return (
    <>
      {/* Primo schermo: cartellino d'intestazione + tabellone */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-28 lg:pt-32">
        <div className="rise-enter self-start lg:sticky lg:top-28">
          <h1 className="font-display text-[clamp(3.75rem,9vw,6rem)] font-extrabold leading-[0.84]">
            Il piano
            <br />
            del tuo set.
          </h1>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-soft">
            Web app per registi, aiuto registi e producer del cinema indipendente. Contratti, budget, piano di
            lavorazione, trasporti e attrezzatura: dal telefono, senza installare nulla.
          </p>

          <dl className="mt-8 border border-ink bg-white text-sm">
            {[
              ['Per', 'Registi, aiuto regia, producer'],
              ['Dove', 'Sul telefono, in pre-produzione e sul set'],
              ['Strumenti', `${onlineCount} online, ${appsData.length - onlineCount} in arrivo`],
            ].map(([k, v], i) => (
              <div key={k} className={`grid grid-cols-[6.5rem_1fr] ${i ? 'border-t border-ink' : ''}`}>
                <dt className="border-r border-ink px-3 py-2 text-[13px] font-medium">{k}</dt>
                <dd className="px-3 py-2">{v}</dd>
              </div>
            ))}
          </dl>

          {/* Solo sotto lg: su desktop il tabellone è già accanto, l'ancora non sposterebbe nulla. */}
          <a
            href="#apps"
            className="press mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-display text-xl font-bold text-paper lg:hidden"
          >
            Apri gli strumenti <ArrowRight size={18} aria-hidden />
          </a>
        </div>

        <div id="apps" className="scroll-mt-24 self-start border border-ink bg-paper-deep p-1.5 sm:p-2">
          <h2 className="sr-only">Gli strumenti SmartSet</h2>
          <ol className="flex flex-col gap-1">
            {online.map((app, i) => (
              <Strip
                key={app.id}
                app={app}
                index={i}
                open={openId === app.id}
                onToggle={() => setOpenId(openId === app.id ? null : app.id)}
              />
            ))}
          </ol>
          <div
            className="wipe-enter my-1 flex items-center justify-between bg-ink px-3 py-2 text-paper sm:px-4"
            style={{ animationDelay: `${120 + online.length * 70}ms` }}
          >
            <span className="font-display text-lg font-bold">Fine giorno 1</span>
            <span className="font-mono text-[11px]">{online.length} strumenti online</span>
          </div>
          <ol className="flex flex-col gap-1" start={online.length + 1}>
            {soon.map((app, i) => (
              <Strip
                key={app.id}
                app={app}
                index={online.length + i}
                open={openId === app.id}
                onToggle={() => setOpenId(openId === app.id ? null : app.id)}
              />
            ))}
          </ol>
        </div>
      </section>

      {/* Chi c'è dietro */}
      <section className="border-y border-ink bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
          <h2 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[0.88] lg:col-span-6">
            Strumenti nati sul set, non in laboratorio.
          </h2>
          <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
            <p>
              Documenti sparsi in mille cartelle, ritardi per una comunicazione persa, carta e tempo sprecati. SmartSet
              nasce da questi problemi, vissuti in prima persona sui set indipendenti.
            </p>
            <p>
              Lo ha creato Nicolò Caloni, producer, per avere gli strumenti che lui per primo voleva sul set. E che usa
              tuttora.
            </p>
            <Link to="/chi-siamo" className="inline-flex items-center gap-1 font-medium text-ink underline">
              La nostra storia <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Moduli gratuiti */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[0.9]">Moduli gratuiti</h2>
            <p className="mt-4 max-w-[40ch] leading-relaxed text-ink-soft">
              Liberatoria e contratto standard, pronti da scaricare in PDF per la tua produzione.
            </p>
            <Link to="/documenti" className="mt-4 inline-flex items-center gap-1 font-medium underline">
              Tutta la libreria <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="flex flex-col gap-1 lg:col-span-8">
            {documentsData.map((doc) => (
              <DocStrip key={doc.id} {...doc} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
