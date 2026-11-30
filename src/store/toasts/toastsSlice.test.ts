import { initialState, toastsReducer, toastsSet } from './toastsSlice';

describe('toastsSlice', () => {
  it('starts empty', () => {
    expect(toastsReducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('writes the given list as it is', () => {
    const items = [{ id: 't1', message: 'Saved', tone: 'success' as const }];

    expect(toastsReducer(initialState, toastsSet({ items }))).toEqual({ items });
  });
});
