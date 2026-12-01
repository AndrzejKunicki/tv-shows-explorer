import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { renderHook } from '@testing-library/react';
import { createStore, type AppStore } from './store';

/** Renders a hook inside a Redux Provider with a fresh (or given) store and a router (for `useNavigate`). */
export const renderHookWithStore = <Result,>(hook: () => Result, store: AppStore = createStore()) => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>
      <MemoryRouter>{children}</MemoryRouter>
    </Provider>
  );
  const rendered = renderHook(hook, { wrapper });

  return { ...rendered, store };
};
