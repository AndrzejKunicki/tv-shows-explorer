import { makeShow } from '@src/store/shows/testShows';
import { request } from './request';
import { abortSearch, fetchAiringToday, fetchHiddenGems, fetchShow, fetchTopRated, searchShows } from './showsApi';
import type { SearchPage } from './types';

vi.mock('./request', () => ({ request: vi.fn() }));
const requestMock = vi.mocked(request);

const searchPage: SearchPage = { query: 'lost', items: [], page: 1, pageCount: 0, total: 0, genres: [] };

beforeEach(() => {
  abortSearch();
  requestMock.mockReset();
});

/** The signal passed to `request` by the n-th call. */
const signalOf = (call: number) => requestMock.mock.calls[call][1]?.signal;

it('searchShows sends the query, sort and page and returns the page', async () => {
  requestMock.mockResolvedValue(searchPage);

  const page = await searchShows({ query: 'law & order', genre: null, sort: 'rating', page: 2 });

  expect(requestMock).toHaveBeenCalledWith('/api/shows/search?q=law+%26+order&sort=rating&page=2', {
    signal: expect.any(AbortSignal),
  });
  expect(page).toEqual(searchPage);
});

it('searchShows sends the genre when one is selected', async () => {
  requestMock.mockResolvedValue(searchPage);

  await searchShows({ query: 'lost', genre: 'Science-Fiction', sort: 'relevance', page: 1 });

  expect(requestMock.mock.calls[0][0]).toBe('/api/shows/search?q=lost&sort=relevance&page=1&genre=Science-Fiction');
});

it('a new search aborts the previous search request', () => {
  requestMock.mockReturnValue(new Promise(() => {}));

  searchShows({ query: 'lo', genre: null, sort: 'relevance', page: 1 });
  searchShows({ query: 'lost', genre: null, sort: 'relevance', page: 1 });

  expect(signalOf(0)?.aborted).toBe(true);
  expect(signalOf(1)?.aborted).toBe(false);
});

it('abortSearch aborts the request in flight without starting a new one', () => {
  requestMock.mockReturnValue(new Promise(() => {}));

  searchShows({ query: 'lost', genre: null, sort: 'relevance', page: 1 });
  abortSearch();

  expect(signalOf(0)?.aborted).toBe(true);
  expect(requestMock).toHaveBeenCalledTimes(1);
});

it('rejects with an AbortError when the response arrives after the abort', async () => {
  let respond = (_page: SearchPage) => {};
  requestMock.mockReturnValue(new Promise((resolve) => (respond = resolve)));

  const search = searchShows({ query: 'lost', genre: null, sort: 'relevance', page: 1 });
  abortSearch();
  respond(searchPage);

  await expect(search).rejects.toMatchObject({ name: 'AbortError' });
});

it.each([
  ['fetchAiringToday', fetchAiringToday, '/api/discover/airing-today'],
  ['fetchTopRated', fetchTopRated, '/api/discover/top-rated'],
  ['fetchHiddenGems', fetchHiddenGems, '/api/discover/hidden-gems'],
])('%s requests its discover row', async (_name, fetchRow, url) => {
  requestMock.mockResolvedValue([makeShow(1, [])]);

  const shows = await fetchRow();

  expect(requestMock).toHaveBeenCalledWith(url);
  expect(shows).toEqual([makeShow(1, [])]);
});

it('fetchShow requests one show by its id', async () => {
  vi.mocked(request).mockResolvedValue(makeShow(7, []));

  const show = await fetchShow(7);

  expect(request).toHaveBeenCalledWith('/api/shows/7');
  expect(show).toEqual(makeShow(7, []));
});
