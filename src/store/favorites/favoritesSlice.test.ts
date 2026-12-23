import { makeShow } from '@src/store/shows/testShows';
import { favoritesReducer, favoritesSet, initialState } from './favoritesSlice';

describe('favoritesSlice', () => {
  it('starts empty', () => {
    expect(favoritesReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('writes the given list as it is', () => {
    expect(favoritesReducer(initialState, favoritesSet({ items: [makeShow(1, [])] }))).toEqual({
      items: [makeShow(1, [])],
      status: 'idle',
      pendingFavorite: null,
    });
  });
});
