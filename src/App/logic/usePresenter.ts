import { useEffect } from 'react';
import { restoreSession } from './tasks/restoreSession';
import { useServerWarmup, type WarmupState } from './useServerWarmup';

/** What the `App` view gets: whether the app is covered by the cold start screen, and that screen's state. */
export interface AppPresenter {
  /** While the stand-by screen shows, the app under it gets no focus, keys or clicks (`inert`). */
  isAppBlocked: boolean;
  warmupState: WarmupState;
  handleRetry: () => void;
}

export const usePresenter = (): AppPresenter => {
  // The header, the stars and the favorites all need the user, so the session is checked here, at the top
  useEffect(() => {
    restoreSession();
  }, []);

  // Here and not in the screen itself, because the app has to be blocked under it; the state changes only
  // a few times at start, so re-rendering the app for it costs nothing
  const { state: warmupState, retry: handleRetry } = useServerWarmup();
  const isAppBlocked = warmupState === 'waking' || warmupState === 'opening' || warmupState === 'failed';

  return { isAppBlocked, warmupState, handleRetry };
};
