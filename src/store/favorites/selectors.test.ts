import { makeShow } from '@src/store/shows/testShows';
import { createStore, type RootState } from '@src/store/store';
import type { FavoritesState } from './favoritesSlice';
import { selectFavoriteCount, selectFavorites, selectIsFavorite } from './selectors';

const rootState = (favorites: FavoritesState): RootState => ({ ...createStore().getState(), favorites });

describe('favorites selectors', () => {
  const state = rootState({ items: [makeShow(1, []), makeShow(2, [])], status: 'loaded', pendingFavorite: null });

  it('return the favorites and their number', () => {
    expect(selectFavorites(state)).toEqual([makeShow(1, []), makeShow(2, [])]);
    expect(selectFavoriteCount(state)).toBe(2);
  });

  it('tell whether a show is a favorite', () => {
    expect(selectIsFavorite(state, 2)).toBe(true);
    expect(selectIsFavorite(state, 3)).toBe(false);
  });
});
