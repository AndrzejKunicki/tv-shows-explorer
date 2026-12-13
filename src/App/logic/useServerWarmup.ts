import { useEffect, useState } from 'react';
import type { WarmupState } from '@src/App/ServerWarmup/logic/usePresenter';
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
    const showTimer = setTimeout(() => setState((current) => (current === 'checking' ? 'waking' : current)), COLD_START_DELAY_MS);

    wakeUpServer(() => !isCurrent).then(({ error }) => {
      if (!isCurrent) {
        return;
      }

      clearTimeout(showTimer);
      if (error !== undefined) {
        setState('failed');

        return;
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
    setState('waking');
    setAttempt((count) => count + 1);
  };

  return { state, retry };
};
