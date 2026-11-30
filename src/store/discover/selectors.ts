import type { RootState } from '@src/store/store';

export const selectAiringToday = (state: RootState) => state.discover.airingToday.shows;
export const selectTopRated = (state: RootState) => state.discover.topRated.shows;
export const selectHiddenGems = (state: RootState) => state.discover.hiddenGems.shows;
