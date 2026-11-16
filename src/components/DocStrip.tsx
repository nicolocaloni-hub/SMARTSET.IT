import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

interface Props {
  id: string;
  name: string;
  description: string;
  format: string;
  text: string;
}

// Un modulo scaricabile, impaginato come una striscia bianca del piano.
export default function DocStrip({ id, name, description, format, text }: Props) {
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');

  const handleDownload = async () => {
    setState('busy');
    try {
      // Il generatore PDF pesa ~1,5 MB: si carica solo al primo clic.
      const { downloadPDF } = await import('../utils/generatePDF');
      await downloadPDF(text, name, `${id}.pdf`);
      setState('idle');
    } catch (error) {
      console.error('Errore nella generazione del PDF:', error instanceof Error ? error.message : 'errore sconosciuto');
      setState('error');
    }
  };

  return (
    <li className="flex flex-col gap-4 border border-ink bg-white px-4 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-5">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-2xl font-bold leading-none sm:text-3xl">{name}</h3>
          <span className="font-mono text-[11px] text-ink-soft">{format}</span>
        </div>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-soft">{description}</p>
        {state === 'error' && (
          <p role="alert" className="mt-2 text-sm text-cue">
            Il PDF non si è generato. Riprova, oppure scrivici dai contatti in fondo alla pagina.
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={handleDownload}
        disabled={state === 'busy'}
        className="press inline-flex shrink-0 items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-strip-blue hover:bg-strip-blue disabled:cursor-wait"
      >
        {state === 'busy' ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Download size={16} aria-hidden />}
        {state === 'busy' ? 'Preparo il PDF' : 'Scarica'}
      </button>
    </li>
  );
}
