import { fetchFavorites } from '@src/api/favoritesApi';
import { ApiError } from '@src/api/request';
import { makeShow } from '@src/store/shows/testShows';
import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { SESSION_ENDED } from './endSession';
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

  it('is loading while the request is in flight', () => {
    fetchFavoritesMock.mockReturnValue(new Promise(() => {}));

    loadFavorites();

    expect(store.getState().favorites.status).toBe('loading');
  });

  it('stores the favorites from the server', async () => {
    fetchFavoritesMock.mockResolvedValue([makeShow(1, [])]);

    const result = await loadFavorites();

    expect(result).toEqual({});
    expect(store.getState().favorites).toEqual({ items: [makeShow(1, [])], status: 'loaded', pendingFavorite: null });
  });

  it('returns the error and keeps the favorites as they are', async () => {
    fetchFavoritesMock.mockRejectedValue(new Error('offline'));

    const result = await loadFavorites();

    expect(result).toEqual({ error: 'offline' });
    expect(store.getState().favorites).toEqual({ items: [], status: 'failed', pendingFavorite: null });
  });

  it('ends the session when the server has none', async () => {
    fetchFavoritesMock.mockRejectedValue(new ApiError('Log in to continue', 401));

    const result = await loadFavorites();

    expect(result).toEqual({ error: SESSION_ENDED });
    expect(store.getState().user.status).toBe('guest');
  });
});
