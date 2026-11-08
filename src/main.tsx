import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
// Font self-hosted, solo sottoinsieme latino e pesi usati.
import '@fontsource/big-shoulders-display/latin-600';
import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/geist/latin-400';
import '@fontsource/geist/latin-500';
import '@fontsource/geist/latin-600';
import '@fontsource/jetbrains-mono/latin-500';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
