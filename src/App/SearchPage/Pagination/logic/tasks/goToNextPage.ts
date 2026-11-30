import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';

/** Loads the next page of the results, unless the last one is already shown. */
export const goToNextPage = async () => {
  const { page, pageCount } = showsStore.get();
  const canGoNext = page < pageCount;
  if (!canGoNext) {
    return { error: null };
  }

  showsStore.set({ page: page + 1 });
  const result = await loadResults();

  return result;
};
