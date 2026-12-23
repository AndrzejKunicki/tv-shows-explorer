import type { SortBy } from '@src/api/types';
import { isAbortError } from '@src/api/request';
import { searchShows } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import type { TaskResult } from './types';

/**
 * Loads the results page for the query, genre, sort order and page in the store; the server filters,
 * sorts and paginates. A newer search request aborts this one (see `searchShows`).
 */
/** What a loaded search showed: the query and filters, and how many results there are. */
export interface SearchSummary {
  query: string;
  genre: string | null;
  sort: SortBy;
  page: number;
  pageCount: number;
  /** All results of the query, before the genre filter. */
  total: number;
}

/** `data` is null when nothing new was loaded (the request was aborted by a newer search). */
export const loadResults = async (): Promise<TaskResult<SearchSummary | null>> => {
  const { query, selectedGenre, sortBy, page } = showsStore.get();
  const params = { query, genre: selectedGenre, sort: sortBy, page };

  try {
    const results = await searchShows(params);
    // The server may correct the page (e.g. past the last one), so the loaded page is the one it sent
    showsStore.set({
      query: results.query,
      items: results.items,
      page: results.page,
      pageCount: results.pageCount,
      genres: results.genres,
      status: 'succeeded',
      error: null,
      loadedParams: { ...params, page: results.page },
    });
    const summary = { ...params, query: results.query, page: results.page, pageCount: results.pageCount, total: results.total };

    return { data: summary };
  } catch (error) {
    // Aborted on purpose: a newer search (or clearing) already owns the state
    if (isAbortError(error)) {
      return { data: null };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';
    showsStore.set({ items: [], pageCount: 0, status: 'failed', error: message, loadedParams: null });

    return { error: message };
  }
};
