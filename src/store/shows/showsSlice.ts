import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SearchParams, Show, SortBy } from '@src/api/types';

export type { SortBy } from '@src/api/types';
export type SearchStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface ShowsState {
  /** Text in the search field; also set by the "Popular on TV today" suggestions. */
  draft: string;
  sortBy: SortBy;
  query: string;
  selectedGenre: string | null;
  page: number;
  /** The current page of results, filtered and sorted by the server. */
  items: Show[];
  pageCount: number;
  /** Genres of all results of the query, so the user can switch to another one. */
  genres: string[];
  status: SearchStatus;
  error: string | null;
  /**
   * What the shown `items` were loaded for. It differs from the current query, genre, sort order and page
   * while their request is in flight, or when it was aborted.
   */
  loadedParams: SearchParams | null;
}

export const initialState: ShowsState = {
  draft: '',
  sortBy: 'relevance',
  query: '',
  selectedGenre: null,
  page: 1,
  items: [],
  pageCount: 0,
  genres: [],
  status: 'idle',
  error: null,
  loadedParams: null,
};

const showsSlice = createSlice({
  name: 'shows',
  initialState,
  reducers: {
    // The only write: assigns the given fields as they are
    showsSet: (state, action: PayloadAction<Partial<ShowsState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { showsSet } = showsSlice.actions;
export const showsReducer = showsSlice.reducer;
