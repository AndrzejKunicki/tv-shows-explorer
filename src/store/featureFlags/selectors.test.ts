import { createStore } from '@src/store/store';
import { featureFlagsSet } from './featureFlagsSlice';
import { selectFeatureFlag } from './selectors';

describe('feature flag selectors', () => {
  it('return the value of one flag', () => {
    const store = createStore();
    store.dispatch(featureFlagsSet({ values: { 'card-design': 'poster' } }));

    expect(selectFeatureFlag(store.getState(), 'card-design')).toBe('poster');
    expect(selectFeatureFlag(store.getState(), 'other')).toBeUndefined();
  });
});
