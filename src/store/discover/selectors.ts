import type { RootState } from '@src/store/store';
import type { FeedName } from './discoverSlice';

export const selectFeedStatus = (state: RootState, feed: FeedName) => state.discover[feed].status;

export const selectAiringToday = (state: RootState) => state.discover.airingToday.shows;
export const selectTopRated = (state: RootState) => state.discover.topRated.shows;
export const selectHiddenGems = (state: RootState) => state.discover.hiddenGems.shows;

/** Names of the most popular shows airing today, offered as one-click searches. */
