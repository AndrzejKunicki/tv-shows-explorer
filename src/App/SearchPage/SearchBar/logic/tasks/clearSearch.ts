import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Empties the field and the results at once, so a late response cannot flash the old results. */
export const clearSearch = async (): Promise<TaskResult<SearchSummary | null>> => {
  showsStore.set({ draft: '' });
  const result = await findShows('');

  return result;
};
