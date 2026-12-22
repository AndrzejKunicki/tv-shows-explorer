import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Puts the suggested name into the search field and searches for it right away. */
export const pickSuggestion = async (name: string): Promise<TaskResult<SearchSummary | null>> => {
  showsStore.set({ draft: name });
  const result = await findShows(name);

  return result;
};
