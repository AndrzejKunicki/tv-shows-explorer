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

  const params = showsStore.getSearchParams();
  const loaded = showsStore.getLoadedParams();
  const isShowingQuery = params.query === query && showsStore.getStatus() === 'succeeded';
  const isLoaded =
    loaded?.query === query && loaded.genre === params.genre && loaded.sort === params.sort && loaded.page === params.page;

  // E.g. a space typed after the last word: the results of this query, genre, sort order and page are shown
  if (isShowingQuery && isLoaded) {
    return { error: null };
  }

  // Same query, but the chosen page, genre or sort order did not load (its request was aborted):
  // load them again and keep the choice. A new query starts from the first page of all genres.
  if (!isShowingQuery) {
    showsStore.startSearch(query);
    showsStore.setGenre(null);
    showsStore.setPage(1);
  }
  const result = await loadResults();

  return result;
};
