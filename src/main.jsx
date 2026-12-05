import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/projects.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
