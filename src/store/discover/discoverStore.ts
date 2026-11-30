import { store } from '@src/store/store';
import { discoverSet, type DiscoverState } from './discoverSlice';

/**
 * Start page feeds for tasks — a database with two operations: `get` returns the data, `set` writes the given fields.
 * What to write is decided by the tasks. This is the only place where tasks meet the Redux API, so switching
 * the state library changes this file, not the tasks.
 */
export const discoverStore = {
  get: () => store.getState().discover,
  set: (fields: Partial<DiscoverState>) => {
    store.dispatch(discoverSet(fields));
  },
};
