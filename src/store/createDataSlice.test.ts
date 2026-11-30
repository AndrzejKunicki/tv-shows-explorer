import { createDataSlice } from './createDataSlice';

describe('createDataSlice', () => {
  const initialState = { name: '', count: 0, tags: ['a'] };
  const { reducer, set } = createDataSlice('test', initialState);

  it('starts with the initial state', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual(initialState);
  });

  it('writes only the given fields, as they are', () => {
    const next = reducer(initialState, set({ count: 2, tags: [] }));

    expect(next).toEqual({ name: '', count: 2, tags: [] });
    expect(set({ count: 2 }).type).toBe('test/set');
  });
});
