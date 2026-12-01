import { fetchTopRated } from '@src/api/showsApi';
import { loadFeed } from './loadFeed';
import type { TaskResult } from './types';

/** Loads the top rated shows: the "Fan favorites" row and the poster wall. */
export const loadTopRated = async (): Promise<TaskResult> => {
  const result = await loadFeed('topRated', fetchTopRated);

  return result;
};
