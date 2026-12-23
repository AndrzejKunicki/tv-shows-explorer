import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Loads the previous page of the results, unless the first one is already shown. */
export const goToPreviousPage = async (): Promise<TaskResult<SearchSummary | null>> => {
  const { page } = showsStore.get();
  const canGoPrev = page > 1;
  if (!canGoPrev) {
    return { data: null };
  }

  showsStore.set({ page: page - 1 });
  const result = await loadResults();

  return result;
};
