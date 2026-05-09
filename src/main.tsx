import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from '@/App.tsx';
import { DictateSettingsProvider } from '@/context/DictateSettingsContext';
import { ThemeProvider } from '@/context/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <DictateSettingsProvider>
          <App />
        </DictateSettingsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
