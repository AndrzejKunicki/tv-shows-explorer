import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter, type InitialEntry } from 'react-router';
import { createStore, type AppStore } from './store';

/**
 * Renders a hook inside a Redux Provider with a fresh (or given) store and a router (for `useNavigate`),
 * at "/" or at the given history entry (an address with its state).
 */
export const renderHookWithStore = <Result,>(
  hook: () => Result,
  store: AppStore = createStore(),
  entry: InitialEntry = '/',
) => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>
      <MemoryRouter initialEntries={[entry]}>{children}</MemoryRouter>
    </Provider>
  );
  const rendered = renderHook(hook, { wrapper });

  return { ...rendered, store };
};
