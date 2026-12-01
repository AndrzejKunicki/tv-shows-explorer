import type { RootState } from '@src/store/store';

export const selectAiringToday = (state: RootState) => state.discover.airingToday.shows;
export const selectTopRated = (state: RootState) => state.discover.topRated.shows;
