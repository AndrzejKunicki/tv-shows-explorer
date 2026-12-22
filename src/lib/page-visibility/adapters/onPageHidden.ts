import { getVisibilityState, subscribeToVisibility } from '@src/lib/page-visibility/core/pageVisibility';

/**
 * Calls `callback` each time the page is hidden: another tab, a minimized window, or the page is being closed
 * (the last moment that is sure to come on mobile). Returns the unsubscribe function.
 */
export const onPageHidden = (callback: () => void) =>
  subscribeToVisibility(() => {
    if (getVisibilityState() === 'hidden') {
      callback();
    }
  });
