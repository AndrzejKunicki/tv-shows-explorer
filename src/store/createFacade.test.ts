import type { AppStore } from '@src/store/store';
import { resetAppStore } from '@src/store/testAppStore';
import { createFacade } from './createFacade';
import { showsSet } from './shows/showsSlice';

vi.mock('@src/store/store', async (importOriginal) => {
  const { mockStoreModule } = await import('@src/store/testAppStore');

  return mockStoreModule(importOriginal);
});

describe('createFacade', () => {
  let store: AppStore;

  beforeEach(() => {
    store = resetAppStore();
  });

  it('reads the selected domain and writes the given fields to it', () => {
    const facade = createFacade((state) => state.shows, showsSet);

    facade.set({ query: 'lost' });

    expect(store.getState().shows.query).toBe('lost');
    expect(facade.get()).toBe(store.getState().shows);
  });
});
