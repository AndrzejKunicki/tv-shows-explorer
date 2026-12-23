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

  it('writes the favorites and reads them back', () => {
    favoritesStore.set({ items: [makeShow(1, [])] });

    expect(store.getState().favorites).toEqual({ items: [makeShow(1, [])], status: 'idle', pendingFavorite: null });
    expect(favoritesStore.get().items).toEqual([makeShow(1, [])]);
  });
});
