import { store } from '@src/store/store';
import { favoritesSet, type FavoritesState } from './favoritesSlice';

/**
 * Favorites for tasks — a database with two operations: `get` returns the data, `set` writes the given fields.
 * What to write is decided by the tasks. This is the only place where tasks meet the Redux API, so switching
 * the state library changes this file, not the tasks.
 */
export const favoritesStore = {
  get: () => store.getState().favorites,
  set: (fields: Partial<FavoritesState>) => {
    store.dispatch(favoritesSet(fields));
  },
};
