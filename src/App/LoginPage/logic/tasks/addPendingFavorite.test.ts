import { addFavorite } from '@src/api/favoritesApi';
import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { initialState } from '@src/store/favorites/favoritesSlice';
import { makeShow } from '@src/store/shows/testShows';
import { addPendingFavorite } from './addPendingFavorite';

vi.mock('@src/api/favoritesApi', () => ({ addFavorite: vi.fn() }));
vi.mock('@src/store/favorites/favoritesStore', () => ({ favoritesStore: { get: vi.fn(), set: vi.fn() } }));
const getMock = vi.mocked(favoritesStore.get);

const lost = makeShow(1, []);
const firefly = makeShow(2, []);

describe('addPendingFavorite', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does nothing without a show clicked as a guest', async () => {
    getMock.mockReturnValue(initialState);

    expect(await addPendingFavorite()).toEqual({ data: null });
    expect(addFavorite).not.toHaveBeenCalled();
  });

  it('adds the show on the server and puts it first', async () => {
    getMock.mockReturnValue({ ...initialState, items: [firefly], pendingFavorite: lost });
    vi.mocked(addFavorite).mockResolvedValue(lost);

    expect(await addPendingFavorite()).toEqual({ data: { show: lost, wasAdded: true } });
    expect(addFavorite).toHaveBeenCalledWith(1);
    expect(vi.mocked(favoritesStore.set).mock.calls).toEqual([[{ pendingFavorite: null }], [{ items: [lost, firefly] }]]);
  });

  it('sends nothing when the user had the show already', async () => {
    getMock.mockReturnValue({ ...initialState, items: [firefly, lost], pendingFavorite: lost });

    expect(await addPendingFavorite()).toEqual({ data: { show: lost, wasAdded: false } });
    expect(addFavorite).not.toHaveBeenCalled();
    expect(vi.mocked(favoritesStore.set).mock.calls).toEqual([[{ pendingFavorite: null }]]);
  });

  it('forgets the show and returns the error when the server refuses', async () => {
    getMock.mockReturnValue({ ...initialState, pendingFavorite: lost });
    vi.mocked(addFavorite).mockRejectedValue(new Error('offline'));

    expect(await addPendingFavorite()).toEqual({ error: 'offline' });
    expect(favoritesStore.set).toHaveBeenCalledTimes(1);
  });
});
