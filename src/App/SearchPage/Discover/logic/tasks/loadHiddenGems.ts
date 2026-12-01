import { fetchHiddenGems } from '@src/api/showsApi';
import { loadFeed } from '@src/tasks/loadFeed';
import type { TaskResult } from '@src/tasks/types';

/**
 * Loads the hidden gems row (the server picks different shows on every request). Only `Discover` shows it,
 * but the row must outlive `Discover`, which unmounts while search results are shown, so it is kept
 * in the store and loaded once per session like the other rows.
 */
export const loadHiddenGems = async (): Promise<TaskResult> => {
  const result = await loadFeed('hiddenGems', fetchHiddenGems);

  return result;
};
