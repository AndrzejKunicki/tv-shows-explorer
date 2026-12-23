import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';
import type { SearchSummary } from '@src/tasks/loadResults';
import type { TaskResult } from '@src/tasks/types';

/**
 * Searches for the text in the field once the user stops typing. It reads the field at that moment,
 * so a suggestion picked during the pause is searched, not the text typed before it.
 */
export const findTypedText = async (): Promise<TaskResult<SearchSummary | null>> => {
  const text = showsStore.get().draft;
  const result = await findShows(text);

  return result;
};
