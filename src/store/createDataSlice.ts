import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/**
 * A store domain as plain data: a slice whose only write assigns the given fields as they are.
 * What to write is decided by the tasks, so every domain looks the same and is created here.
 */
export const createDataSlice = <State extends object>(name: string, initialState: State) => {
  const slice = createSlice({
    name,
    initialState,
    reducers: {
      set: (state, action: PayloadAction<Partial<State>>) => {
        Object.assign(state as State, action.payload);
      },
    },
  });
  const { reducer } = slice;
  const { set } = slice.actions;

  return { reducer, set };
};
