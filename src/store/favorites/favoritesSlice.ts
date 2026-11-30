import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Show } from '@src/api/types';

/** A copy of the favorites kept on the server; it changes only after the server has confirmed a change. */
export interface FavoritesState {
  /** The most recently added first, like the server sends them. */
  items: Show[];
}

export const initialState: FavoritesState = { items: [] };

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // The only write: assigns the given fields as they are
    favoritesSet: (state, action: PayloadAction<Partial<FavoritesState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { favoritesSet } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
