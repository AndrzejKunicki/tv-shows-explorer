import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';

export type TypeQueryResult = { hasQueryChanged: boolean };

/**
 * Shows the typed text in the field and tells whether the query changed: spaces at the ends do not change it,
 * so typing a space between words does not restart the debounce or abort anything.
 * When the text means a new query, the search request in flight is aborted at once: its response is already
 * outdated, and it must not flash on the screen while the user is still typing.
 * The search itself starts after the debounce in the presenter (`findTypedText`).
 */
export const typeQuery = (text: string): TypeQueryResult => {
  const query = text.trim();
  const { draft, query: shownQuery } = showsStore.get();
  const hasQueryChanged = query !== draft.trim();
  showsStore.set({ draft: text });

  const isNewQuery = hasQueryChanged && query !== shownQuery;
  if (isNewQuery) {
    abortSearch();
  }

  return { hasQueryChanged };
};
