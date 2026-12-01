import { createDataSlice } from '@src/store/createDataSlice';
import type { Show } from '@src/api/types';

export type FeedStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
/** Feeds shown by several components; the hidden gems are shown only by `Discover` and live in its presenter. */
export type FeedName = 'airingToday' | 'topRated';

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
};

export const { reducer: discoverReducer, set: discoverSet } = createDataSlice('discover', initialState);
