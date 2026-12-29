import { getFeatureFlags, useFeatureFlag } from './selectors';
import { featureFlagsStore, initialState } from './store';

describe('feature flag selectors', () => {
  beforeEach(() => featureFlagsStore.set(initialState));

  it('give one flag to a presenter, redrawing when it changes, and all of them to a function', () => {
    const { result } = renderHook(() => useFeatureFlag('card-design'));

    expect(result.current).toBeUndefined();

    act(() => featureFlagsStore.set({ values: { 'card-design': 'poster', other: 'on' } }));

    expect(result.current).toBe('poster');
    expect(getFeatureFlags()).toEqual({ 'card-design': 'poster', other: 'on' });
  });
});
