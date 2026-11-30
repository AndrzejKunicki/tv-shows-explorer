import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';

/**
 * Shows the typed text in the field. When the text means a new query, the search request in flight is
 * aborted at once: its response is already outdated, and it must not flash on the screen while the user
 * is still typing. The same query (e.g. a space typed at the end) keeps it, such as a page that is loading.
 * The search itself starts after the debounce in the presenter (`findTypedText`).
 */
export const typeQuery = (text: string) => {
  showsStore.setDraft(text);

  const isNewQuery = text.trim() !== showsStore.getSearchParams().query;
  if (isNewQuery) {
    abortSearch();
  }
};
