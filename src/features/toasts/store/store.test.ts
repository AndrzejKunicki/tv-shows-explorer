import { initialState, toastsStore } from './store';

const toast = { id: 't1', message: 'Saved', tone: 'success' as const };

describe('toastsStore', () => {
  beforeEach(() => toastsStore.set(initialState));

  it('writes the toasts as a new state and reads them back', () => {
    const before = toastsStore.get();

    toastsStore.set({ items: [toast] });

    expect(toastsStore.get()).toEqual({ items: [toast] });
    expect(toastsStore.get()).not.toBe(before);
  });

  it('tells the subscribers about every write until they unsubscribe', () => {
    const listener = vi.fn();
    const unsubscribe = toastsStore.subscribe(listener);

    toastsStore.set({ items: [toast] });
    unsubscribe();
    toastsStore.set({ items: [] });

    expect(listener).toHaveBeenCalledTimes(1);
  });
});
