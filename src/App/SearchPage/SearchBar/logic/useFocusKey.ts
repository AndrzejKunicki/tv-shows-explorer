import { useEffect, type RefObject } from 'react';
import { trackEvent } from '@src/tasks/trackEvent';
import { isTypingTarget } from './utils/isTypingTarget';

/** Pressing this key anywhere on the page (outside a text field) focuses the search field. */
export const FOCUS_KEY = '/';

/** Focuses the field on `FOCUS_KEY` pressed outside a text field (a key on the window is an external source). */
export const useFocusKey = (inputRef: RefObject<HTMLInputElement | null>) => {
  useEffect(() => {
    const handleGlobalKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === FOCUS_KEY && !isTypingTarget(event.target)) {
        event.preventDefault();
        inputRef.current?.focus();
        trackEvent('search_focus_key_used', {});
      }
    };
    document.addEventListener('keydown', handleGlobalKey);

    return () => document.removeEventListener('keydown', handleGlobalKey);
  }, [inputRef]);
};
