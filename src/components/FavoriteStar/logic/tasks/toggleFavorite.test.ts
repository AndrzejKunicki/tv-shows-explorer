import { addFavorite, removeFavorite } from '@src/api/favoritesApi';
import { ApiError } from '@src/api/request';
import type { Show } from '@src/api/types';
import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { makeShow } from '@src/store/shows/testShows';
import { endSession, SESSION_ENDED } from '@src/tasks/endSession';
import { toggleFavorite } from './toggleFavorite';

vi.mock('@src/api/favoritesApi', () => ({ addFavorite: vi.fn(), removeFavorite: vi.fn() }));
vi.mock('@src/tasks/endSession', () => ({ SESSION_ENDED: 'session-ended', endSession: vi.fn() }));
vi.mock('@src/store/favorites/favoritesStore', () => ({ favoritesStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(favoritesStore);
const show = makeShow(7, []);
const other = makeShow(1, []);
const favorites = (items: Show[]) => ({ items, status: 'loaded' as const, pendingFavorite: null });

describe('toggleFavorite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('adds a show on the server and puts the show sent back first', async () => {
    store.get.mockReturnValue(favorites([other]));
    const saved = { ...show, name: 'From server' };
    vi.mocked(addFavorite).mockResolvedValue(saved);

    const result = await toggleFavorite(show);

    expect(result).toEqual({ data: true });
    expect(addFavorite).toHaveBeenCalledWith(7);
    expect(store.set).toHaveBeenCalledWith({ items: [saved, other] });
  });

  it('removes a favorite on the server, then from the list', async () => {
    store.get.mockReturnValue(favorites([other, show]));
    vi.mocked(removeFavorite).mockResolvedValue(undefined);

    const result = await toggleFavorite(show);

    expect(result).toEqual({ data: false });
    expect(removeFavorite).toHaveBeenCalledWith(7);
    expect(store.set).toHaveBeenCalledWith({ items: [other] });
  });

  it('after a confirmed add, waits for the given step before adding locally', async () => {
    store.get.mockReturnValue(favorites([]));
    vi.mocked(addFavorite).mockResolvedValue(show);
    let addedWhileWaiting = true;
    const waitBeforeAdding = vi.fn(async () => {
      addedWhileWaiting = store.set.mock.calls.length > 0;
    });

    await toggleFavorite(show, waitBeforeAdding);

    expect(waitBeforeAdding).toHaveBeenCalledTimes(1);
    expect(addedWhileWaiting).toBe(false);
    expect(store.set).toHaveBeenCalledWith({ items: [show] });
  });

  it('does not run the step on remove or when the server fails', async () => {
    const waitBeforeAdding = vi.fn(async () => {});
    store.get.mockReturnValueOnce(favorites([show])).mockReturnValue(favorites([]));
    vi.mocked(removeFavorite).mockResolvedValue(undefined);
    vi.mocked(addFavorite).mockRejectedValue(new Error('API error: 502'));

    await toggleFavorite(show, waitBeforeAdding);
    await toggleFavorite(show, waitBeforeAdding);

    expect(waitBeforeAdding).not.toHaveBeenCalled();
  });

  it('does not add the show twice when another star added it meanwhile', async () => {
    store.get.mockReturnValueOnce(favorites([])).mockReturnValue(favorites([show]));
    vi.mocked(addFavorite).mockResolvedValue(show);

    const result = await toggleFavorite(show);

    expect(result).toEqual({ data: true });
    expect(store.set).not.toHaveBeenCalled();
  });

  it('changes nothing locally when the server fails', async () => {
    store.get.mockReturnValue(favorites([]));
    vi.mocked(addFavorite).mockRejectedValue(new Error('API error: 502'));

    const result = await toggleFavorite(show);

    expect(result).toEqual({ error: 'API error: 502' });
    expect(store.set).not.toHaveBeenCalled();
  });

  it('ends the session when the server has none', async () => {
    store.get.mockReturnValue(favorites([]));
    vi.mocked(addFavorite).mockRejectedValue(new ApiError('Log in to continue', 401));

    const result = await toggleFavorite(show);

    expect(result).toEqual({ error: SESSION_ENDED });
    expect(endSession).toHaveBeenCalledTimes(1);
    expect(store.set).not.toHaveBeenCalled();
  });
});
