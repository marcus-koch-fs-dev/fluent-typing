import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from '@/App.tsx';
import { DictateSettingsProvider } from '@/context/DictateSettingsContext';
import { SourceTextProvider } from './context/sourceTextContext/SourceTextContext';
import { ThemeProvider } from '@/context/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <DictateSettingsProvider>
          <SourceTextProvider>
            <App />
          </SourceTextProvider>
        </DictateSettingsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
