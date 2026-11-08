import { useEffect } from 'react';
import { documentsData } from '../data/documents';
import DocStrip from '../components/DocStrip';

export default function Documents() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
      <h1 className="rise-enter font-display text-[clamp(3.25rem,9vw,6rem)] font-extrabold leading-[0.85]">
        Libreria documenti da set
      </h1>
      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
        Liberatorie e contratti standard, gratuiti, per la tua produzione. Il PDF si genera al momento, pronto da
        stampare o da far firmare.
      </p>

      <ul className="mt-12 flex flex-col gap-1">
        {documentsData.map((doc) => (
          <DocStrip key={doc.id} {...doc} />
        ))}
      </ul>

      <p className="mt-10 max-w-[64ch] text-sm leading-relaxed text-ink-soft">
        I documenti sono modelli standard. Per casi specifici è sempre consigliata la revisione di un consulente legale.
      </p>
    </div>
  );
}
