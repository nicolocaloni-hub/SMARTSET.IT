import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
      <h1 className="rise-enter font-display text-[clamp(3.25rem,9vw,6rem)] font-extrabold leading-[0.85]">
        Scena tagliata.
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink-soft">
        Questa pagina non esiste o è stata spostata. Gli strumenti sono tutti nella home.
      </p>
      <Link to="/#apps" className="press mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-display text-xl font-bold text-paper">
        Vai agli strumenti <ArrowRight size={18} aria-hidden />
      </Link>
    </div>
  );
}
