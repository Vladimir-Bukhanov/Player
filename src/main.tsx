import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary.tsx';
import { DialogProvider } from './contexts/DialogContext/DialogProvider.tsx';
import { PlayerProvider } from './contexts/PlayerContext/PlayerProvider.tsx';
import { store } from './store/store.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <DialogProvider>
          <PlayerProvider>
            <ErrorBoundary>
              <App />
            </ErrorBoundary>
          </PlayerProvider>
        </DialogProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
);
