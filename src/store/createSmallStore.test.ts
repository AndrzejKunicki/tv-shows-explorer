import { createSmallStore } from './createSmallStore';

describe('createSmallStore', () => {
  it('writes the given fields as a new state and reads it back', () => {
    const store = createSmallStore({ items: [] as string[], status: 'idle' });
    const before = store.get();

    store.set({ items: ['a'] });

    expect(store.get()).toEqual({ items: ['a'], status: 'idle' });
    expect(store.get()).not.toBe(before);
  });

  it('tells the subscribers about every write until they unsubscribe', () => {
    const store = createSmallStore({ count: 0 });
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.set({ count: 1 });
    unsubscribe();
    store.set({ count: 2 });

    expect(listener).toHaveBeenCalledTimes(1);
  });
});
