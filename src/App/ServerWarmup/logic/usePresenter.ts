import { useEffect, useState } from 'react';
import { wakeUpServer } from './tasks/wakeUpServer';

/** A server that answers within this time is awake: the screen is not shown at all (no flash). */
export const COLD_START_DELAY_MS = 1500;
/** How long the projector flash lasts before the app shows. */
export const OPENING_MS = 700;

/** `checking`: waiting quietly; `waking`: the stand-by screen; `opening`: the flash; `ready`: gone. */
export type WarmupState = 'checking' | 'waking' | 'opening' | 'ready' | 'failed';

/** What the `ServerWarmup` view gets: whether and what to show, and the retry handler. */
export interface ServerWarmupPresenter {
  isVisible: boolean;
  state: WarmupState;
  title: string;
  text: string;
  isFailed: boolean;
  handleRetry: () => void;
}

export const usePresenter = (): ServerWarmupPresenter => {
  const [state, setState] = useState<WarmupState>('checking');
  // Changing it starts waking the server again (the retry button)
  const [attempt, setAttempt] = useState(0);

  // The server and the timers are external sources: wait for the server, show the screen only for a cold start
  useEffect(() => {
    let isCurrent = true;
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    const showTimer = setTimeout(() => setState((current) => (current === 'checking' ? 'waking' : current)), COLD_START_DELAY_MS);

    wakeUpServer().then(({ error }) => {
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

  const handleRetry = () => {
    setState('waking');
    setAttempt((count) => count + 1);
  };
  const isFailed = state === 'failed';
  const isVisible = state === 'waking' || state === 'opening' || isFailed;
  const title = isFailed ? 'The projector jammed' : 'The projector is warming up';
  const text = isFailed
    ? 'The server did not wake up. Check your connection and try again.'
    : 'Our free server sleeps after a break. Waking it up can take up to a minute; the show starts by itself.';

  return { isVisible, state, title, text, isFailed, handleRetry };
};
