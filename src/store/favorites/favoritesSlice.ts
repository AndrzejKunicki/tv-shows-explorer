import { createDataSlice } from '@src/store/createDataSlice';
import type { Show } from '@src/api/types';

/** A copy of the favorites kept on the server; it changes only after the server has confirmed a change. */
export interface FavoritesState {
  /** The most recently added first, like the server sends them. */
  items: Show[];
}

export const initialState: FavoritesState = { items: [] };

export const { reducer: favoritesReducer, set: favoritesSet } = createDataSlice('favorites', initialState);
