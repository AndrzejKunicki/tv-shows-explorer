import { initialState, toastsStore } from './store';

describe('toastsStore', () => {
  it('starts without toasts and keeps the ones written', () => {
    expect(toastsStore.get()).toEqual(initialState);

    toastsStore.set({ items: [{ id: 't1', message: 'Saved', tone: 'success' }] });

    expect(toastsStore.get().items).toMatchObject([{ message: 'Saved' }]);
  });
});
