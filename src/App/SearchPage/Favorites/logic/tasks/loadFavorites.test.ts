import { fetchFavorites } from '@src/api/favoritesApi';
import { makeShow } from '@src/store/shows/testShows';
import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { loadFavorites } from './loadFavorites';

vi.mock('@src/api/favoritesApi', () => ({ fetchFavorites: vi.fn() }));
vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});
const fetchFavoritesMock = vi.mocked(fetchFavorites);

describe('loadFavorites', () => {
  let store: AppStore;

  beforeEach(() => {
    fetchFavoritesMock.mockReset();
    store = resetAppStore();
  });

  it('stores the favorites from the server', async () => {
    fetchFavoritesMock.mockResolvedValue([makeShow(1, [])]);

    const result = await loadFavorites();

    expect(result).toEqual({ error: null });
    expect(store.getState().favorites).toEqual({ items: [makeShow(1, [])] });
  });

  it('returns the error and leaves the favorites as they are', async () => {
    fetchFavoritesMock.mockRejectedValue(new Error('offline'));

    const result = await loadFavorites();

    expect(result).toEqual({ error: 'offline' });
    expect(store.getState().favorites.items).toEqual([]);
  });
});
