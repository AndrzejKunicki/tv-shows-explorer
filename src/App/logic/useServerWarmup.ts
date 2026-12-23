import { useEffect, useState } from 'react';
import type { WarmupState } from '@src/App/ServerWarmup/logic/usePresenter';
import { trackEvent } from '@src/tasks/trackEvent';
import { wakeUpServer } from './tasks/wakeUpServer';

/** A server that answers within this time is awake: the screen is not shown at all (no flash). */
export const COLD_START_DELAY_MS = 1500;
/** How long the projector flash lasts before the app shows. */
export const OPENING_MS = 700;

export type { WarmupState };

/** Waits for the sleeping server and tells which screen to show; `retry` starts waiting again. */
export const useServerWarmup = () => {
  const [state, setState] = useState<WarmupState>('checking');
  // Changing it starts waking the server again (the retry button)
  const [attempt, setAttempt] = useState(0);

  // The server and the timers are external sources: wait for the server, show the screen only for a cold start
  useEffect(() => {
    let isCurrent = true;
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    // Analytics: how long people wait for a cold server, and whether it woke up at all
    const startedAt = Date.now();
    let isCold = attempt > 0;
    const showTimer = setTimeout(() => {
      isCold = true;
      setState((current) => (current === 'checking' ? 'waking' : current));
    }, COLD_START_DELAY_MS);

    wakeUpServer(() => !isCurrent).then(({ error }) => {
      if (!isCurrent) {
        return;
      }

      clearTimeout(showTimer);
      const waitedSeconds = Math.round((Date.now() - startedAt) / 1000);
      if (error !== undefined) {
        setState('failed');
        trackEvent('server_wake_failed', { waitedSeconds });

        return;
      }

      if (isCold) {
        trackEvent('server_woke_up', { waitedSeconds });
      }
      // An awake server: straight to the app; a woken one: the projector flash first
      setState((current) => (current === 'checking' ? 'ready' : 'opening'));
      openTimer = setTimeout(() => setState('ready'), OPENING_MS);
    });

    return () => {
      isCurrent = false;
      clearTimeout(showTimer);
      clearTimeout(openTimer);
    };
  }, [attempt]);

  const retry = () => {
    trackEvent('server_wake_retried', {});
    setState('waking');
    setAttempt((count) => count + 1);
  };

  return { state, retry };
};
