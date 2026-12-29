import { useEffect, useRef, type ChangeEvent, type FormEvent, type KeyboardEvent, type RefObject } from 'react';
import { useAppSelector } from '@src/store/hooks';
import { selectDraft } from '@src/store/shows/selectors';
import { clearSearch } from './tasks/clearSearch';
import { findTypedText } from './tasks/findTypedText';
import { typeQuery } from './tasks/typeQuery';
import { trackEvent } from '@src/tasks/trackEvent';
import { trackSearchResult } from '@src/tasks/trackSearchResult';
import { useFocusKey } from './useFocusKey';

/** How long the text must stay unchanged before it is searched. */
export const SEARCH_DEBOUNCE_MS = 300;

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

  useFocusKey(inputRef);

  const searchTypedText = async () => {
    const result = await findTypedText();
    trackSearchResult('typing', result);
  };
  // A space typed at the end does not change the query, so the waiting search keeps its time
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { data: hasQueryChanged } = typeQuery(event.target.value);
    if (hasQueryChanged) {
      cancelDebounce();
      debounceTimer.current = setTimeout(searchTypedText, SEARCH_DEBOUNCE_MS);
    }
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      cancelDebounce();
      clearSearch();
      trackEvent('search_cleared', {});
    }
  };

  return { value, inputRef, handleChange, handleSubmit, handleKeyDown };
};
