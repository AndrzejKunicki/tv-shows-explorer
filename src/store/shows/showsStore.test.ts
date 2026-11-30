import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { initialState } from './showsSlice';
import { showsStore } from './showsStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('showsStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('writes the given fields and reads them back', () => {
    showsStore.set({ query: 'lost', status: 'loading' });

    expect(store.getState().shows).toEqual({ ...initialState, query: 'lost', status: 'loading' });
    expect(showsStore.get()).toBe(store.getState().shows);
  });
});
