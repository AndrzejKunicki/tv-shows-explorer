import { featureFlagsStore, initialState } from './store';

describe('featureFlagsStore', () => {
  it('starts without flags and keeps the ones written', () => {
    expect(featureFlagsStore.get()).toEqual(initialState);

    featureFlagsStore.set({ values: { 'card-design': 'poster' } });

    expect(featureFlagsStore.get().values).toEqual({ 'card-design': 'poster' });
  });
});
