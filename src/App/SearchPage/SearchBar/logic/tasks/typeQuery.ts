import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';

/**
 * Shows the typed text in the field. The search request in flight is aborted at once: its response is
 * already outdated, and it must not flash on the screen while the user is still typing.
 * The search itself starts after the debounce in the presenter (`findTypedText`).
 */
export const typeQuery = (text: string) => {
  showsStore.setDraft(text);
  abortSearch();
};
