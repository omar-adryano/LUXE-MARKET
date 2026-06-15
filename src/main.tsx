import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.onerror = function(m, s, l, c, e) {
  console.log('CRASH: ', m, e?.stack);
  fetch('/api/health?error=' + encodeURIComponent(String(m)));
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);