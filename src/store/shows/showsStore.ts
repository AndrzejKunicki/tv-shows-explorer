import type { SearchPage, SearchParams, SortBy } from '@src/api/types';
import { store } from '@src/store/store';
import {
  selectDraft,
  selectPage,
  selectPageCount,
  selectQuery,
  selectSelectedGenre,
  selectSortBy,
  selectStatus,
} from './selectors';
import {
  draftChanged,
  genreChanged,
  pageChanged,
  resultsReceived,
  searchCleared,
  searchFailed,
  searchStarted,
  sortChanged,
} from './showsSlice';

/**
 * Search data for tasks: named reads and writes in terms of the domain. It is the only place where
 * tasks meet the Redux API, so switching the state library changes this file, not the tasks.
 */
export const showsStore = {
  /** The text in the search field, which may not be searched yet (debounce). */
  getDraft: () => selectDraft(store.getState()),
  getPage: () => selectPage(store.getState()),
  getPageCount: () => selectPageCount(store.getState()),
  getSelectedGenre: () => selectSelectedGenre(store.getState()),
  getSortBy: () => selectSortBy(store.getState()),
  getQuery: () => selectQuery(store.getState()),
  getStatus: () => selectStatus(store.getState()),
  /** What the shown results were loaded for; differs from `getSearchParams()` while they are not loaded yet. */
  getLoadedParams: () => store.getState().shows.loadedParams,
  /** What the current results page is made of: query, genre, sort order and page. */
  getSearchParams: (): SearchParams => {
    const state = store.getState();
    const params = {
      query: selectQuery(state),
      genre: selectSelectedGenre(state),
      sort: selectSortBy(state),
      page: selectPage(state),
    };

    return params;
  },

  setDraft: (text: string) => {
    store.dispatch(draftChanged(text));
  },
  setPage: (page: number) => {
    store.dispatch(pageChanged(page));
  },
  setSort: (sort: SortBy) => {
    store.dispatch(sortChanged(sort));
  },
  setGenre: (genre: string | null) => {
    store.dispatch(genreChanged(genre));
  },
  clearSearch: () => {
    store.dispatch(searchCleared());
  },
  startSearch: (query: string) => {
    store.dispatch(searchStarted(query));
  },
  receiveResults: (results: SearchPage, params: SearchParams) => {
    store.dispatch(resultsReceived({ results, params }));
  },
  failSearch: (message: string) => {
    store.dispatch(searchFailed(message));
  },
};
