import { initialState, showsReducer, showsSet } from './showsSlice';
import { testShows } from './testShows';

describe('showsSlice', () => {
  it('starts empty and idle', () => {
    expect(showsReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('writes only the given fields, as they are', () => {
    const next = showsReducer(initialState, showsSet({ query: 'lost', items: testShows, page: 2 }));

    expect(next).toEqual({ ...initialState, query: 'lost', items: testShows, page: 2 });
  });
});
