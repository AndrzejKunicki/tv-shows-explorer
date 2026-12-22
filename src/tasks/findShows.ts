import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from './loadResults';
import type { SearchSummary } from './loadResults';
import type { TaskResult } from './types';

/** Searches shows for the query (first page, all genres, current sort order); an empty query clears the search. */
/** `data` is null when no new results were loaded (the field was cleared, or the results are shown already). */
export const findShows = async (rawQuery: string): Promise<TaskResult<SearchSummary | null>> => {
  const query = rawQuery.trim();
  if (!query) {
    // Whatever is in flight belongs to an older search. The field text and the sort order are the user's and stay
    abortSearch();
    showsStore.set({
      query: '',
      selectedGenre: null,
      page: 1,
      items: [],
      pageCount: 0,
      genres: [],
      status: 'idle',
      error: null,
      loadedParams: null,
    });

    return { data: null };
  }

  const shown = showsStore.get();
  const loaded = shown.loadedParams;
  const isShowingQuery = shown.query === query && shown.status === 'succeeded';
  const isLoaded =
    loaded?.query === query &&
    loaded.genre === shown.selectedGenre &&
    loaded.sort === shown.sortBy &&
    loaded.page === shown.page;

  // E.g. a space typed after the last word: the results of this query, genre, sort order and page are shown
  if (isShowingQuery && isLoaded) {
    return { data: null };
  }

  // Same query, but the chosen page, genre or sort order did not load (its request was aborted):
  // load them again and keep the choice. A new query starts from the first page of all genres.
  if (!isShowingQuery) {
    showsStore.set({ query, status: 'loading', error: null, selectedGenre: null, page: 1 });
  }
  const result = await loadResults();

  return result;
};
