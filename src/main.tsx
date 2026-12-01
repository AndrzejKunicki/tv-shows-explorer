import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router';
import { App } from './App/App';
import { store } from './store/store';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      {/* #/ and #/login: a hash address works on GitHub Pages, which knows only index.html */}
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>,
);
