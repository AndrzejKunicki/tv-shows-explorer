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
    favoritesLoaded: (state, action: PayloadAction<Show[]>) => {
      state.items = action.payload;
    },
    favoriteAdded: (state, action: PayloadAction<Show>) => {
      state.items.unshift(action.payload);
    },
    favoriteRemoved: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((show) => show.id !== action.payload);
    },
  },
});

export const { favoritesLoaded, favoriteAdded, favoriteRemoved } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
