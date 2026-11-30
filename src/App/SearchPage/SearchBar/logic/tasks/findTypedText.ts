import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';

/**
 * Searches for the text in the field once the user stops typing. It reads the field at that moment,
 * so a suggestion picked during the pause is searched, not the text typed before it.
 */
export const findTypedText = async () => {
  const text = showsStore.get().draft;
  const result = await findShows(text);

  return result;
};
