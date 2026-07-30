import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { DialogProvider } from './contexts/DialogContext/DialogProvider.tsx';
import { PlayerProvider } from './contexts/PlayerContext/PlayerProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <DialogProvider>
        <PlayerProvider>
          <App />
        </PlayerProvider>
      </DialogProvider>
    </BrowserRouter>
  </StrictMode>,
);
