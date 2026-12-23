import { abortSearch, searchShows } from '@src/api/showsApi';
import { showsSet } from '@src/store/shows/showsSlice';
import { makeSearchPage, testShows } from '@src/store/shows/testShows';
import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { findShows } from './findShows';

vi.mock('@src/api/showsApi', () => ({ abortSearch: vi.fn(), searchShows: vi.fn() }));
vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});
const searchShowsMock = vi.mocked(searchShows);

describe('findShows', () => {
  let store: AppStore;

  beforeEach(() => {
    vi.mocked(abortSearch).mockClear();
    searchShowsMock.mockReset();
    store = resetAppStore();
  });

  it('searches the first page of all genres, keeping the sort order', async () => {
    searchShowsMock.mockResolvedValue(makeSearchPage({ query: 'Banana', items: testShows.slice(0, 3) }));
    store.dispatch(showsSet({ sortBy: 'rating' }));
    store.dispatch(showsSet({ selectedGenre: 'Drama' }));
    store.dispatch(showsSet({ page: 3 }));

    const result = await findShows('  Banana ');

    expect(result.data).toMatchObject({ query: 'Banana', genre: null, sort: 'rating', page: 1 });
    expect(searchShowsMock.mock.calls[0][0]).toEqual({ query: 'Banana', genre: null, sort: 'rating', page: 1 });
    expect(store.getState().shows).toMatchObject({ status: 'succeeded', query: 'Banana', items: testShows.slice(0, 3) });
  });

  it('does nothing when the results of the same query are shown (a space typed at the end)', async () => {
    searchShowsMock.mockResolvedValue(makeSearchPage({ query: 'banana', pageCount: 3 }));
    await findShows('banana');

    await findShows('banana ');

    expect(searchShowsMock).toHaveBeenCalledTimes(1);
  });

  it('loads the chosen page again when its request was aborted, keeping the page and genre', async () => {
    searchShowsMock.mockResolvedValue(makeSearchPage({ query: 'lost', pageCount: 3 }));
    await findShows('lost');
    store.dispatch(showsSet({ selectedGenre: 'Drama' }));
    store.dispatch(showsSet({ page: 2 }));

    await findShows('lost ');

    expect(searchShowsMock).toHaveBeenCalledTimes(2);
    expect(searchShowsMock.mock.calls[1][0]).toEqual({ query: 'lost', genre: 'Drama', sort: 'relevance', page: 2 });
  });

  it('searches the same query again after a failure', async () => {
    searchShowsMock.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(makeSearchPage({ query: 'lost' }));

    await findShows('lost');
    await findShows('lost');

    expect(searchShowsMock).toHaveBeenCalledTimes(2);
    expect(store.getState().shows.status).toBe('succeeded');
  });

  it('is loading while the request is in flight', () => {
    searchShowsMock.mockReturnValue(new Promise(() => {}));

    findShows('lost');

    expect(store.getState().shows).toMatchObject({ status: 'loading', query: 'lost' });
  });

  it('returns the error when the request fails', async () => {
    searchShowsMock.mockRejectedValue(new Error('Network down'));

    const result = await findShows('lost');

    expect(result).toEqual({ error: 'Network down' });
    expect(store.getState().shows).toMatchObject({ status: 'failed', error: 'Network down' });
  });

  it('clears the results for an empty query without a request, aborting the one in flight', async () => {
    await findShows('   ');

    expect(abortSearch).toHaveBeenCalledTimes(1);
    expect(searchShowsMock).not.toHaveBeenCalled();
    expect(store.getState().shows).toMatchObject({ status: 'idle', query: '', items: [] });
  });
});
