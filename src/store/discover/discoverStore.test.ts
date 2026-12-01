import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { discoverStore } from './discoverStore';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('discoverStore', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('writes a feed and reads it back', () => {
    discoverStore.set({ airingToday: { shows: [], status: 'loading' } });

    expect(store.getState().discover.airingToday).toEqual({ shows: [], status: 'loading' });
    expect(discoverStore.get().airingToday.status).toBe('loading');
  });
});
