import { store } from '@src/store/store';
import { showsSet, type ShowsState } from './showsSlice';

/**
 * Search data for tasks — a database with two operations: `get` returns the data, `set` writes the given fields.
 * What to write is decided by the tasks. This is the only place where tasks meet the Redux API, so switching
 * the state library changes this file, not the tasks.
 */
export const showsStore = {
  get: () => store.getState().shows,
  set: (fields: Partial<ShowsState>) => {
    store.dispatch(showsSet(fields));
  },
};
