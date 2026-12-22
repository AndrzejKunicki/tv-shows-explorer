import type { SortBy } from '@src/api/types';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Changes the sort order and loads the first page sorted that way. */
export const changeSort = async (sort: SortBy): Promise<TaskResult<SearchSummary | null>> => {
  showsStore.set({ sortBy: sort, page: 1 });
  const result = await loadResults();

  return result;
};
