import { useEffect } from 'react';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pb-24 pt-28 lg:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="rise-enter font-display text-[clamp(3.5rem,10vw,6rem)] font-extrabold leading-[0.85]">Chi siamo</h1>

        <p className="mt-10 max-w-[30ch] font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[0.95]">
          Fare cinema è una magia che richiede un’organizzazione perfetta.
        </p>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
          Dietro ogni inquadratura, ogni ciak e ogni emozione sullo schermo c’è una macchina complessa fatta di persone,
          tempo e risorse. SmartSet nasce per proteggere questa magia, eliminando il caos organizzativo e restituendo
          spazio alla creatività.
        </p>
      </div>

      <div className="mt-16 border-y border-ink bg-white">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
          <section className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold">La nostra storia</h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
              L’idea di SmartSet non è nata in un laboratorio informatico, ma sul campo. È nata vivendo in prima persona
              la realtà dei set indipendenti, di fronte a problemi fin troppo comuni: documenti sparsi tra mille
              cartelle, ritardi dovuti a inefficienze comunicative, un enorme spreco di carta e, soprattutto, di tempo
              prezioso. Il cinema indipendente aveva bisogno di strumenti all’altezza della sua ambizione.
            </p>
          </section>

          <section className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display text-3xl font-bold">La nostra missione</h2>
            <p className="mt-4 bg-strip-yellow px-4 py-3 font-display text-3xl font-bold leading-none">
              Rendere il cinema indipendente alla portata di tutti.
            </p>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
              Digitalizziamo e semplifichiamo i processi organizzativi, con strumenti intuitivi per registi, aiuto
              registi e producer. La tecnologia deve essere un alleato invisibile, che lascia concentrare su ciò che
              conta: raccontare la propria storia.
            </p>
          </section>
        </div>
      </div>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[0.9] lg:col-span-5">
            Chi c’è dietro SmartSet
          </h2>
          <p className="max-w-[62ch] text-lg leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7">
            Sono Nicolò Caloni, producer: mi occupo della parte creativa e finanziaria e lavoro nel mondo dei
            cortometraggi con il service di produzione{' '}
            <a
              href="https://www.instagram.com/prismafilm.pf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline"
            >
              PrismaFilm
            </a>
            . Organizzando e producendo i miei progetti e quelli di giovani registi ho vissuto sulla mia pelle le sfide
            della gestione di un set. Così ho unito la passione per il cinema a quella per lo sviluppo software:
            SmartSet raccoglie gli strumenti che io per primo avrei voluto sul set, e che tuttora uso.
          </p>
        </div>
      </section>
    </div>
  );
}
