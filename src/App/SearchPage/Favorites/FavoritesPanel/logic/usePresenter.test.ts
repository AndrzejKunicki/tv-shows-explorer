import { favoritesSet } from '@src/store/favorites/favoritesSlice';
import { makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { type FavoritesLoadStatus, usePresenter } from './usePresenter';

const renderWith = (loadStatus: FavoritesLoadStatus, shows = [makeShow(1, [])]) => {
  const store = createStore();
  store.dispatch(favoritesSet({ items: shows }));

  return renderHookWithStore(() => usePresenter(loadStatus), store).result.current;
};

describe('FavoritesPanel usePresenter', () => {
  it('returns the favorite shows without a message', () => {
    expect(renderWith('loaded')).toMatchObject({ shows: [makeShow(1, [])], message: null });
  });

  it('explains how to add favorites when there are none', () => {
    expect(renderWith('loaded', []).message).toBe('No favorites yet. Tap the star on any show to add it.');
  });

  it('shows loading and failure messages', () => {
    expect(renderWith('loading', []).message).toBe('Loading favorites…');
    expect(renderWith('failed').message).toBe('Could not load favorites. Try again later.');
  });
});
