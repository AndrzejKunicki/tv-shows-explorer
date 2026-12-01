import { createDataSlice } from '@src/store/createDataSlice';
import type { Show } from '@src/api/types';

/** `idle` for a guest; the favorites are loaded by the login and session tasks, not by a component. */
export type FavoritesStatus = 'idle' | 'loading' | 'loaded' | 'failed';

/** The user's favorites kept on the server; the copy changes only after the server has confirmed a change. */
export interface FavoritesState {
  /** The most recently added first, like the server sends them. */
  items: Show[];
  status: FavoritesStatus;
}

export const initialState: FavoritesState = { items: [], status: 'idle' };

export const { reducer: favoritesReducer, set: favoritesSet } = createDataSlice('favorites', initialState);
