import type { SearchStatus } from '@src/store/shows/showsSlice';

/** The line under the search field: searching, an error, or nothing found; null when the results speak for themselves. */
export const getSearchMessage = (status: SearchStatus, query: string, count: number, error: string | null) => {
  if (status === 'loading') {
    return 'Searching…';
  }
  if (status === 'failed') {
    return `Something went wrong: ${error}`;
  }
  if (status === 'succeeded' && count === 0) {
    return `No shows found for "${query}". Try another title, or pick something below.`;
  }

  return null;
};
