import { createStore } from '@src/store/store';
import { selectToasts } from './selectors';
import { toastsSet } from './toastsSlice';

describe('toasts selectors', () => {
  it('return the toasts', () => {
    const store = createStore();
    store.dispatch(toastsSet({ items: [{ id: 't1', message: 'Added', tone: 'success' }] }));

    expect(selectToasts(store.getState())).toMatchObject([{ message: 'Added' }]);
  });
});
