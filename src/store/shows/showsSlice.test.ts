import {
  draftChanged,
  genreChanged,
  initialState,
  pageChanged,
  resultsReceived,
  searchCleared,
  searchFailed,
  searchStarted,
  showsReducer,
  sortChanged,
  type ShowsState,
} from './showsSlice';
import { makeReceived, testShows } from './testShows';

describe('showsSlice', () => {
  it('starts empty and idle', () => {
    expect(showsReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('starts a search: only the query and the status change', () => {
    const state: ShowsState = { ...initialState, selectedGenre: 'Crime', page: 3, error: 'offline' };
    const next = showsReducer(state, searchStarted('murder'));

    expect(next).toMatchObject({ status: 'loading', query: 'murder', selectedGenre: 'Crime', page: 3, error: null });
  });

  it('stores the page sent by the server and what it was requested with', () => {
    const received = makeReceived({ query: 'murder', items: testShows.slice(0, 3), page: 2, pageCount: 3, genres: ['Crime'] });
    const next = showsReducer(showsReducer(initialState, searchStarted('murder')), resultsReceived(received));

    expect(next).toMatchObject({
      status: 'succeeded',
      query: 'murder',
      items: received.results.items,
      page: 2,
      pageCount: 3,
      genres: ['Crime'],
      error: null,
      loadedParams: received.params,
    });
  });

  it('stores the error on failure and drops the results', () => {
    const withResults = showsReducer(initialState, resultsReceived(makeReceived({ items: testShows, pageCount: 3 })));
    const next = showsReducer(withResults, searchFailed('boom'));

    expect(next).toMatchObject({ status: 'failed', error: 'boom', items: [], pageCount: 0, loadedParams: null });
  });

  it('changes the genre, the sort order and the page, each on its own', () => {
    const state: ShowsState = { ...initialState, page: 3 };

    expect(showsReducer(state, genreChanged('Comedy'))).toMatchObject({ selectedGenre: 'Comedy', page: 3 });
    expect(showsReducer(state, genreChanged(null)).selectedGenre).toBeNull();
    expect(showsReducer(state, sortChanged('rating'))).toMatchObject({ sortBy: 'rating', page: 3 });
    expect(showsReducer(initialState, pageChanged(2)).page).toBe(2);
  });

  it('clears the search but keeps the field text and the sort order', () => {
    const state: ShowsState = { ...initialState, items: testShows, query: 'q', draft: ' ', sortBy: 'rating' };

    expect(showsReducer(state, searchCleared())).toEqual({ ...initialState, draft: ' ', sortBy: 'rating' });
  });

  it('stores the search field text', () => {
    expect(showsReducer(initialState, draftChanged('Lost')).draft).toBe('Lost');
  });
});
