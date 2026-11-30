import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Show } from '@src/api/types';

export type FeedStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
export type FeedName = 'airingToday' | 'topRated' | 'hiddenGems';

export interface Feed {
  shows: Show[];
  status: FeedStatus;
}

/** Rows for the start page as the server sends them; the poster wall is built from `topRated`. */
export type DiscoverState = Record<FeedName, Feed>;

const createEmptyFeed = (): Feed => ({ shows: [], status: 'idle' });

export const initialState: DiscoverState = {
  airingToday: createEmptyFeed(),
  topRated: createEmptyFeed(),
  hiddenGems: createEmptyFeed(),
};

const discoverSlice = createSlice({
  name: 'discover',
  initialState,
  reducers: {
    // The only write: assigns the given feeds as they are
    discoverSet: (state, action: PayloadAction<Partial<DiscoverState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { discoverSet } = discoverSlice.actions;
export const discoverReducer = discoverSlice.reducer;
