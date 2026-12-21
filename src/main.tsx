import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import siteConfig from './config/siteConfig';
import { applySiteTheme } from './theme';
import './index.css';

applySiteTheme(siteConfig);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
