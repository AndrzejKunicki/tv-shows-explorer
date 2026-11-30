import { isAbortError } from '@src/api/request';
import { searchShows } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';

export type LoadResultsResult = { error: string | null };

/**
 * Loads the results page for the query, genre, sort order and page in the store; the server filters,
 * sorts and paginates. A newer search request aborts this one (see `searchShows`).
 */
export const loadResults = async (): Promise<LoadResultsResult> => {
  try {
    const params = showsStore.getSearchParams();
    const results = await searchShows(params);
    // The server may correct the page (e.g. past the last one), so the loaded page is the one it sent
    showsStore.receiveResults(results, { ...params, page: results.page });

    return { error: null };
  } catch (error) {
    // Aborted on purpose: a newer search (or clearing) already owns the state
    if (isAbortError(error)) {
      return { error: null };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';
    showsStore.failSearch(message);

    return { error: message };
  }
};
