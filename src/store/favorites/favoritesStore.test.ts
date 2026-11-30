import { makeShow } from '@src/store/shows/testShows';
import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { favoritesStore } from './favoritesStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('favoritesStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('stores the favorites loaded from the server', () => {
    favoritesStore.setFavorites([makeShow(1, [])]);

    expect(store.getState().favorites).toEqual({ items: [makeShow(1, [])] });
  });

  it('adds and removes a favorite', () => {
    favoritesStore.add(makeShow(1, []));

    expect(favoritesStore.isFavorite(1)).toBe(true);

    favoritesStore.remove(1);

    expect(favoritesStore.isFavorite(1)).toBe(false);
  });
});
