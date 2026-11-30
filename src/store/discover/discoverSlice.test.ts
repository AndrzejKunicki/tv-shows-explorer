import { discoverReducer, discoverSet, initialState } from './discoverSlice';
import { withPoster } from './testState';

describe('discoverSlice', () => {
  it('starts with empty idle feeds', () => {
    expect(discoverReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('writes only the given feeds, as they are', () => {
    const topRated = { shows: [withPoster(1, 9)], status: 'succeeded' as const };

    expect(discoverReducer(initialState, discoverSet({ topRated }))).toEqual({ ...initialState, topRated });
  });
});
