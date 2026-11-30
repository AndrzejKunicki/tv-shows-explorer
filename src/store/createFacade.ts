import type { PayloadAction } from '@reduxjs/toolkit';
import { store, type RootState } from '@src/store/store';

/**
 * The facade of a domain for tasks — a database with two operations: `get` returns the data, `set` writes
 * the given fields. It is the only place where tasks meet the Redux API, so switching the state library
 * changes this file, not the tasks.
 */
export const createFacade = <State>(
  select: (state: RootState) => State,
  setAction: (fields: Partial<State>) => PayloadAction<Partial<State>>,
) => {
  const get = () => select(store.getState());
  const set = (fields: Partial<State>) => {
    store.dispatch(setAction(fields));
  };

  return { get, set };
};
