import { initialState, toastsStore } from './store';

const TOAST_ID = '205dd722-647e-43b7-bbc4-079342f2f1da';

it('starts without toasts and keeps the ones written', () => {
  expect(toastsStore.get()).toEqual(initialState);

  toastsStore.set({ items: [{ id: TOAST_ID, message: 'Saved', tone: 'success' }] });

  expect(toastsStore.get().items).toMatchObject([{ message: 'Saved' }]);
});
