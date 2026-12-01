import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Loads the next page of the results, unless the last one is already shown. */
export const goToNextPage = async (): Promise<TaskResult> => {
  const { page, pageCount } = showsStore.get();
  const canGoNext = page < pageCount;
  if (!canGoNext) {
    return {};
  }

  showsStore.set({ page: page + 1 });
  const result = await loadResults();

  return result;
};
