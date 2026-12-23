import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Removes the genre filter and loads the first page of all results. */
export const showAllGenres = async (): Promise<TaskResult<SearchSummary | null>> => {
  showsStore.set({ selectedGenre: null, page: 1 });
  const result = await loadResults();

  return result;
};
