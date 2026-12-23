import { searchShows } from '@src/api/showsApi';
import { showsSet } from '@src/store/shows/showsSlice';
import { makeSearchPage, testShows } from '@src/store/shows/testShows';
import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { loadResults } from './loadResults';

vi.mock('@src/api/showsApi', () => ({ searchShows: vi.fn() }));
vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});
const searchShowsMock = vi.mocked(searchShows);

describe('loadResults', () => {
  let store: AppStore;

  beforeEach(() => {
    searchShowsMock.mockReset();
    store = resetAppStore();
    store.dispatch(showsSet({ query: 'lost', status: 'loading' }));
  });

  it('requests the page for the query, genre, sort order and page in the store', async () => {
    searchShowsMock.mockResolvedValue(makeSearchPage());
    store.dispatch(showsSet({ selectedGenre: 'Drama' }));
    store.dispatch(showsSet({ sortBy: 'rating' }));
    store.dispatch(showsSet({ page: 2 }));

    await loadResults();

    expect(searchShowsMock).toHaveBeenCalledWith({ query: 'lost', genre: 'Drama', sort: 'rating', page: 2 });
  });

  it('stores the page sent by the server', async () => {
    const page = makeSearchPage({ items: testShows.slice(0, 3), page: 2, pageCount: 3, genres: ['Crime'] });
    searchShowsMock.mockResolvedValue(page);

    const result = await loadResults();

    expect(result).toEqual({
      data: { query: 'lost', genre: null, sort: 'relevance', page: 2, pageCount: 3, total: page.total },
    });
    expect(store.getState().shows).toMatchObject({
      status: 'succeeded',
      items: page.items,
      page: 2,
      pageCount: 3,
      genres: ['Crime'],
      loadedParams: { query: 'lost', genre: null, sort: 'relevance', page: 2 },
    });
  });

  it('stores and returns the error when the request fails', async () => {
    searchShowsMock.mockRejectedValue(new Error('TVmaze API error: 503'));

    const result = await loadResults();

    expect(result).toEqual({ error: 'TVmaze API error: 503' });
    expect(store.getState().shows).toMatchObject({ status: 'failed', error: 'TVmaze API error: 503', items: [] });
  });

  it('ignores an aborted request: a newer search already owns the results', async () => {
    searchShowsMock.mockRejectedValue(new DOMException('Aborted', 'AbortError'));

    const result = await loadResults();

    expect(result).toEqual({ data: null });
    expect(store.getState().shows).toMatchObject({ status: 'loading', error: null });
  });
});
