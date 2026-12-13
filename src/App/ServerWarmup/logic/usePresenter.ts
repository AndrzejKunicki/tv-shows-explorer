import { useEffect, useRef, type RefObject } from 'react';

/** `checking`: waiting quietly; `waking`: the stand-by screen; `opening`: the flash; `ready`: gone. */
export type WarmupState = 'checking' | 'waking' | 'opening' | 'ready' | 'failed';

export interface ServerWarmupProps {
  state: WarmupState;
  onRetry: () => void;
}

/** What the `ServerWarmup` view gets: whether and what to show, and the retry handler. */
export interface ServerWarmupPresenter {
  isVisible: boolean;
  isFailed: boolean;
  title: string;
  text: string;
  screenRef: RefObject<HTMLDivElement | null>;
}

export const usePresenter = ({ state }: ServerWarmupProps): ServerWarmupPresenter => {
  const screenRef = useRef<HTMLDivElement>(null);
  const isFailed = state === 'failed';
  const isVisible = state === 'waking' || state === 'opening' || isFailed;

  // The app under the screen is inert, so keyboard focus moves onto the screen when it shows and again after
  // "Try again" (the button with focus disappears); while the button shows, it has the focus itself
  const isWaiting = isVisible && !isFailed;
  useEffect(() => {
    if (isWaiting) {
      screenRef.current?.focus();
    }
  }, [isWaiting]);

  const title = isFailed ? 'The projector jammed' : 'The projector is warming up';
  const text = isFailed
    ? 'The server did not wake up. Check your connection and try again.'
    : 'Our free server sleeps after a break. Waking it up can take up to a minute; the show starts by itself.';

  return { isVisible, isFailed, title, text, screenRef };
};
