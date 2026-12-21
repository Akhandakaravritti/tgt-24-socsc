import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { ProgressProvider } from './context/ProgressContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      <ProgressProvider gistFilename="tgt24-socsc-progress.json">
        <App />
      </ProgressProvider>
    </LanguageProvider>
  </React.StrictMode>
);
