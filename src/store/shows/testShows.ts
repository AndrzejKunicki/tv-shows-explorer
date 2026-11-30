import type { SearchPage, Show } from '@src/api/types';
import type { ShowsState } from './showsSlice';

export const makeShow = (id: number, genres: string[]): Show => ({
  id,
  name: `Show ${id}`,
  genres,
  language: 'English',
  premiered: '2020-01-01',
  summary: null,
  url: `https://www.tvmaze.com/shows/${id}`,
  image: null,
  rating: { average: null },
  weight: 50,
});

export const testShows: Show[] = [
  makeShow(1, ['Drama', 'Crime']),
  makeShow(2, ['Comedy']),
  makeShow(3, ['Crime', 'Mystery']),
  makeShow(4, ['Comedy', 'Drama']),
  makeShow(5, ['Adventure']),
  makeShow(6, []),
  makeShow(7, ['Crime']),
];

/** A page of search results as the server sends it. */
export const makeSearchPage = (overrides: Partial<SearchPage> = {}): SearchPage => ({
  query: 'lost',
  items: [],
  page: 1,
  pageCount: 1,
  total: 0,
  genres: [],
  ...overrides,
});

/** Shows state fields of a loaded results page, as `loadResults` writes them. */
export const makeResults = (overrides: Partial<SearchPage> = {}): Partial<ShowsState> => {
  const { query, items, page, pageCount, genres } = makeSearchPage(overrides);
  const loadedParams = { query, genre: null, sort: 'relevance' as const, page };

  return { query, items, page, pageCount, genres, status: 'succeeded', error: null, loadedParams };
};
