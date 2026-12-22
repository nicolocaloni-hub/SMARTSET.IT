import { useEffect, useState } from 'react';

interface Props {
  shots: string[];
  name: string;
  className?: string;
  paused?: boolean;
}

// Schermate reali dell'app in un telefono; scorrono da sole e si scelgono dai pallini.
// L'autoplay si ferma con reduced-motion, al passaggio del mouse e con il focus dentro.
export default function PhoneShots({ shots, name, className = 'w-[180px] sm:w-[200px]', paused = false }: Props) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (shots.length < 2 || paused || hold) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % shots.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [shots.length, paused, hold]);

  if (shots.length === 0) return null;

  return (
    <figure
      className={`shrink-0 ${className}`}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <div className="relative aspect-[640/1328] overflow-hidden rounded-[1.6rem] border-[6px] border-ink bg-ink">
        {shots.map((src, k) => (
          <img
            key={src}
            src={src}
            alt={k === index ? `${name}, schermata ${k + 1} di ${shots.length}` : ''}
            aria-hidden={k !== index}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,filter] duration-500 ease-[var(--ease-out-strong)] ${
              k === index ? 'opacity-100 blur-0' : 'opacity-0 blur-[3px]'
            }`}
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="mt-1 flex justify-center">
          {shots.map((_, k) => (
            <button
              key={k}
              type="button"
              onClick={() => setIndex(k)}
              aria-label={`Mostra schermata ${k + 1}`}
              aria-current={k === index}
              className="group flex h-8 min-w-6 items-center justify-center px-1"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  k === index ? 'w-6 bg-current' : 'w-1.5 bg-current/30 group-hover:bg-current/60'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
