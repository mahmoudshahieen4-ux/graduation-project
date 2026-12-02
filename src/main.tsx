import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './animations.css';

// T3.1: Removed window.fetch override - use src/lib/api.ts client instead
// Security: Global override added Authorization to ALL requests including third-party

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
  