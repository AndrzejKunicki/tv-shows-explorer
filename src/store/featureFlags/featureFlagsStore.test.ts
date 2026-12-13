import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { featureFlagsStore } from './featureFlagsStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('featureFlagsStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('writes the flags and reads them back', () => {
    featureFlagsStore.set({ values: { 'card-design': 'poster' } });

    expect(store.getState().featureFlags.values).toEqual({ 'card-design': 'poster' });
    expect(featureFlagsStore.get().values['card-design']).toBe('poster');
  });
});
