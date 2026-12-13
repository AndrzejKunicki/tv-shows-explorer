import { featureFlagsReducer, featureFlagsSet, initialState } from './featureFlagsSlice';

describe('featureFlagsSlice', () => {
  it('starts without flags and writes the given ones as they are', () => {
    expect(featureFlagsReducer(undefined, { type: 'init' })).toEqual({ values: {} });
    expect(featureFlagsReducer(initialState, featureFlagsSet({ values: { 'card-design': 'poster' } }))).toEqual({
      values: { 'card-design': 'poster' },
    });
  });
});
