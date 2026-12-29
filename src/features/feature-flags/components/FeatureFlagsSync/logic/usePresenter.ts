import { useEffect } from 'react';
import { usePageVisibility } from '@src/lib/page-visibility';
import { loadFeatureFlags } from '@src/features/feature-flags/store/actions';

/** How often the flags are asked for: a changed flag reaches every open page within this time. */
export const POLL_INTERVAL_MS = 5000;

/**
 * Keeps the feature flags up to date without a reload: asks the server at start and then every few seconds,
 * but only while the page is visible (a hidden tab does not poll, a shown one asks again at once).
 */
export const usePresenter = (): void => {
  const isPageVisible = usePageVisibility();

  // A timer is an external source; the next poll starts when the previous one has finished, so they never overlap
  useEffect(() => {
    if (!isPageVisible) {
      return;
    }

    let isActive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const poll = async () => {
      await loadFeatureFlags();
      if (isActive) {
        timer = setTimeout(poll, POLL_INTERVAL_MS);
      }
    };
    poll();

    return () => {
      isActive = false;
      clearTimeout(timer);
    };
  }, [isPageVisible]);
};
