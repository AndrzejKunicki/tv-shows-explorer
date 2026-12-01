import { fetchHiddenGems } from '@src/api/showsApi';
import type { Show } from '@src/api/types';
import type { TaskResult } from '@src/tasks/types';

/** Loads the hidden gems row (the server picks different shows on every visit). */
export const loadHiddenGems = async (): Promise<TaskResult<Show[]>> => {
  try {
    const shows = await fetchHiddenGems();

    return { data: shows };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
