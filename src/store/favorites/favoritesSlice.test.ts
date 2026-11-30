import { makeShow } from '@src/store/shows/testShows';
import { favoriteAdded, favoriteRemoved, favoritesLoaded, favoritesReducer, initialState } from './favoritesSlice';

describe('favoritesSlice', () => {
  it('starts empty', () => {
    expect(favoritesReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('stores the favorites loaded from the server', () => {
    expect(favoritesReducer(initialState, favoritesLoaded([makeShow(1, [])]))).toEqual({ items: [makeShow(1, [])] });
  });

  it('puts an added show first', () => {
    const state = { items: [makeShow(1, []), makeShow(2, [])] };

    expect(favoritesReducer(state, favoriteAdded(makeShow(3, []))).items.map((show) => show.id)).toEqual([3, 1, 2]);
  });

  it('removes a show', () => {
    const state = { items: [makeShow(1, []), makeShow(2, [])] };

    expect(favoritesReducer(state, favoriteRemoved(1)).items.map((show) => show.id)).toEqual([2]);
  });
});
