import { fetchAiringToday } from '@src/api/showsApi';
import { loadFeed } from './loadFeed';
import type { TaskResult } from './types';

/** Loads the shows airing today: the "Airing today" row and the "Popular on TV today" suggestions. */
export const loadAiringToday = async (): Promise<TaskResult> => {
  const result = await loadFeed('airingToday', fetchAiringToday);

  return result;
};
