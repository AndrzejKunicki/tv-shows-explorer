import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { showsStore } from './showsStore';
import { makeSearchPage, testShows } from './testShows';

const params = { query: 'lost', genre: null, sort: 'relevance' as const, page: 2 };

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('showsStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('runs a search: started, then the results page received with its parameters', () => {
    showsStore.startSearch('lost');

    expect(store.getState().shows).toMatchObject({ status: 'loading', query: 'lost' });
    expect(showsStore.getQuery()).toBe('lost');
    expect(showsStore.getStatus()).toBe('loading');

    showsStore.receiveResults(makeSearchPage({ query: 'lost', items: testShows, page: 2, pageCount: 3 }), params);

    expect(store.getState().shows).toMatchObject({ status: 'succeeded', items: testShows });
    expect(showsStore.getPage()).toBe(2);
    expect(showsStore.getPageCount()).toBe(3);
    expect(showsStore.getLoadedParams()).toEqual(params);
  });

  it('stores a failed search', () => {
    showsStore.startSearch('lost');
    showsStore.failSearch('Network down');

    expect(store.getState().shows).toMatchObject({ status: 'failed', error: 'Network down', items: [] });
  });

  it('clears the search', () => {
    showsStore.receiveResults(makeSearchPage({ items: testShows }), params);
    showsStore.clearSearch();

    expect(store.getState().shows).toMatchObject({ status: 'idle', query: '', items: [] });
    expect(showsStore.getLoadedParams()).toBeNull();
  });

  it('returns the search parameters of the results page', () => {
    showsStore.startSearch('lost');
    showsStore.setGenre('Drama');
    showsStore.setSort('rating');
    showsStore.setPage(2);

    expect(showsStore.getSearchParams()).toEqual({ query: 'lost', genre: 'Drama', sort: 'rating', page: 2 });
    expect(showsStore.getSortBy()).toBe('rating');
  });

  it('sets and removes the genre', () => {
    showsStore.setGenre('Drama');

    expect(showsStore.getSelectedGenre()).toBe('Drama');

    showsStore.setGenre(null);

    expect(showsStore.getSelectedGenre()).toBeNull();
  });

  it('stores the search field text', () => {
    showsStore.setDraft('Lost');

    expect(store.getState().shows.draft).toBe('Lost');
    expect(showsStore.getDraft()).toBe('Lost');
  });
});
