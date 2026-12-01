import { useEffect } from 'react';
import { restoreSession } from './tasks/restoreSession';

/** The app shell has nothing to show by itself: it only finds out who the user is, once at start. */
export const usePresenter = (): void => {
  // The header, the stars and the favorites all need the user, so the session is checked here, at the top
  useEffect(() => {
    restoreSession();
  }, []);
};
