import { store } from '@src/store/store';
import { toastsSet, type ToastsState } from './toastsSlice';

/**
 * Toasts for tasks — a database with two operations: `get` returns the data, `set` writes the given fields.
 * What to write is decided by the tasks. This is the only place where tasks meet the Redux API, so switching
 * the state library changes this file, not the tasks.
 */
export const toastsStore = {
  get: () => store.getState().toasts,
  set: (fields: Partial<ToastsState>) => {
    store.dispatch(toastsSet(fields));
  },
};
