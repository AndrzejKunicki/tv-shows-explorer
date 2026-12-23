import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/** Filters the results by the genre, or shows all genres again when it is already selected; starts from page 1. */
export const toggleGenre = async (genre: string): Promise<TaskResult<SearchSummary | null>> => {
  const isSelected = showsStore.get().selectedGenre === genre;
  const selectedGenre = isSelected ? null : genre;
  showsStore.set({ selectedGenre, page: 1 });

  const result = await loadResults();

  return result;
};
