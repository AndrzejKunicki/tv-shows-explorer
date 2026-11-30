import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { toastsStore } from './toastsStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('toastsStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('writes the toasts and reads them back', () => {
    const items = [{ id: 't1', message: 'Saved', tone: 'success' as const }];

    toastsStore.set({ items });

    expect(store.getState().toasts.items).toEqual(items);
    expect(toastsStore.get().items).toEqual(items);
  });
});
