import { useEffect, useRef, type ChangeEvent, type FormEvent, type KeyboardEvent, type RefObject } from 'react';
import { useAppSelector } from '@src/store/hooks';
import { selectDraft } from '@src/store/shows/selectors';
import { clearSearch } from './tasks/clearSearch';
import { findTypedText } from './tasks/findTypedText';
import { typeQuery } from './tasks/typeQuery';

/** Pressing this key anywhere on the page (outside a text field) focuses the search field. */
export const FOCUS_KEY = '/';

/** How long the text must stay unchanged before it is searched. */
export const SEARCH_DEBOUNCE_MS = 300;

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

/** What the `SearchBar` view gets: the field value, its ref and the handlers. */
export interface SearchBarPresenter {
  value: string;
  inputRef: RefObject<HTMLInputElement | null>;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  handleKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const usePresenter = (): SearchBarPresenter => {
  // The text lives in the store, because the "Popular on TV today" suggestions also set it
  const value = useAppSelector(selectDraft);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce: waiting for a pause in typing is a reaction of the UI, so the timer lives here and dies with it
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cancelDebounce = () => clearTimeout(debounceTimer.current);

  useEffect(() => cancelDebounce, []);

  useEffect(() => {
    const handleGlobalKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === FOCUS_KEY && !isTyping(event.target)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleGlobalKey);

    return () => document.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // A space typed at the end does not change the query, so the waiting search keeps its time
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { data: hasQueryChanged } = typeQuery(event.target.value);
    if (hasQueryChanged) {
      cancelDebounce();
      debounceTimer.current = setTimeout(findTypedText, SEARCH_DEBOUNCE_MS);
    }
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      cancelDebounce();
      clearSearch();
    }
  };

  return { value, inputRef, handleChange, handleSubmit, handleKeyDown };
};
