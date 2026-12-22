import type { SearchParams } from '@src/api/types';

/** The query string of a search request: q, sort and page, and the genre when one is selected. */
export const buildSearchQuery = (params: SearchParams) => {
  const query = new URLSearchParams({ q: params.query, sort: params.sort, page: String(params.page) });
  if (params.genre) {
    query.set('genre', params.genre);
  }

  const text = query.toString();

  return text;
};
