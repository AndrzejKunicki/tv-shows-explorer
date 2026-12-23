import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { userStore } from './userStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('userStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('writes the user and reads it back', () => {
    userStore.set({ email: 'a@x.io', status: 'authorized' });

    expect(store.getState().user).toEqual({ email: 'a@x.io', status: 'authorized', isAdmin: false });
    expect(userStore.get().email).toBe('a@x.io');
  });
});
