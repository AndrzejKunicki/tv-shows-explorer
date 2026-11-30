import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults, type LoadResultsResult } from './loadResults';

/** Searches shows for the query (first page, all genres, current sort order); an empty query clears the search. */
export const findShows = async (rawQuery: string): Promise<LoadResultsResult> => {
  const query = rawQuery.trim();
  if (!query) {
    // Whatever is in flight belongs to an older search
    abortSearch();
    showsStore.clearSearch();

    return { error: null };
  }

  // E.g. a space typed after the last word: same query, so keep the results, genre and page as they are
  if (showsStore.hasResultsFor(query)) {
    return { error: null };
  }

  // Same query, but the chosen page, genre or sort order did not load (its request was aborted):
  // load them again and keep the choice. A new query starts from the first page of all genres.
  if (!showsStore.isShowingResultsOf(query)) {
    showsStore.startSearch(query);
  }
  const result = await loadResults();

  return result;
};
