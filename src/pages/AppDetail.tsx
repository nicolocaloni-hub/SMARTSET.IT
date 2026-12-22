import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { appsData, stripClass } from '../data/apps';
import NotFound from './NotFound';
import PhoneShots from '../components/PhoneShots';

export default function AppDetail() {
  const { appId } = useParams();
  const index = appsData.findIndex((a) => a.id === appId);
  const app = appsData[index];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [appId]);

  if (!app) return <NotFound />;

  const soon = app.status === 'soon';
  const others = appsData.filter((a) => a.id !== app.id);

  return (
    <div className="pb-24 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link to="/#apps" className="inline-flex items-center gap-1 text-sm font-medium underline">
          <ArrowLeft size={14} aria-hidden /> Tutti gli strumenti
        </Link>

        {/* La striscia dell'app, a tutta larghezza */}
        <header key={app.id} className={`strip-enter mt-6 border border-ink ${stripClass[app.strip]}`}>
          <div className="grid gap-4 px-4 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:items-end sm:px-6 sm:py-8">
            <span className="font-mono text-xs tabular">{String(index + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <h1 className="font-display text-[clamp(3rem,9vw,6rem)] font-extrabold leading-[0.85]">{app.name}</h1>
              <p className="mt-3 text-lg">{app.role}</p>
            </div>
            <span className="font-mono text-xs">{app.code}</span>
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-[60ch] text-xl leading-relaxed">{app.description}</p>

            <div className="mt-8">
              {soon ? (
                <p className="font-display text-2xl font-bold">In lavorazione, disponibile a breve.</p>
              ) : (
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-display text-xl font-bold text-paper"
                >
                  Apri {app.name} <ArrowUpRight size={18} aria-hidden />
                </a>
              )}
            </div>

            <h2 className="mt-14 font-display text-3xl font-bold">{soon ? 'Cosa farà' : 'Cosa fa'}</h2>
            <dl className="mt-4 border-t border-ink">
              {app.features.map((f) => (
                <div key={f.title} className="grid gap-1 border-b border-ink py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="font-medium">{f.title}</dt>
                  <dd className="text-ink-soft">{f.description}</dd>
                </div>
              ))}
            </dl>
          </div>

          {app.screenshots.length > 0 && (
            <div className="flex justify-center lg:col-span-4 lg:col-start-9 lg:justify-end">
              <PhoneShots key={app.id} shots={app.screenshots} name={app.name} className="w-[230px] sm:w-[260px] lg:sticky lg:top-24" />
            </div>
          )}
        </div>

        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold">Gli altri strumenti</h2>
          <ul className="mt-4 flex flex-col gap-1">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  to={`/app/${o.id}`}
                  className={`${stripClass[o.strip]} flex items-center justify-between gap-4 border border-ink px-4 py-3 transition-transform duration-200 ease-[var(--ease-out-strong)] hover:translate-x-1.5`}
                >
                  <span className="font-display text-2xl font-bold">{o.name}</span>
                  <span className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="hidden sm:inline">{o.code}</span>
                    <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
