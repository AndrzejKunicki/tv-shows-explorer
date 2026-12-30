import { makeShow } from '#src/api/testShows.ts';
import { findShow } from '#src/tasks/findShow.ts';
import { findShowsPage } from '#src/tasks/findShowsPage.ts';
import { request } from '#src/testServer.ts';

vi.mock('#src/tasks/findShow.ts', () => ({ findShow: vi.fn() }));
vi.mock('#src/tasks/findShowsPage.ts', () => ({ findShowsPage: vi.fn() }));

const searchPage = { query: 'lost', items: [], page: 2, pageCount: 3, total: 9, genres: ['Drama'] };

beforeEach(() => {
  vi.mocked(findShowsPage).mockReset().mockResolvedValue(searchPage);
  vi.mocked(findShow).mockReset().mockResolvedValue({ ok: true, show: makeShow(42, ['Drama']) });
});

it('GET /api/shows/search returns the requested page', async () => {
  const response = await request('/api/shows/search?q=lost&genre=Drama&sort=rating&page=2');

  expect(response.status).toBe(200);
  expect(response.body).toEqual(searchPage);
  expect(findShowsPage).toHaveBeenCalledWith({ query: 'lost', genre: 'Drama', sort: 'rating', page: 2 });
});

it('GET /api/shows/search answers 400 for wrong parameters', async () => {
  const response = await request('/api/shows/search?q=lost&page=abc');

  expect(response.status).toBe(400);
  expect(response.body).toEqual({ error: expect.stringContaining('"page"') });
  expect(findShowsPage).not.toHaveBeenCalled();
});

it('GET /api/shows/:id returns the show', async () => {
  const response = await request('/api/shows/42');

  expect(response.status).toBe(200);
  expect(response.body).toEqual(makeShow(42, ['Drama']));
  expect(findShow).toHaveBeenCalledWith(42);
});

it('GET /api/shows/:id answers 404 for an unknown show and 400 for a wrong id', async () => {
  vi.mocked(findShow).mockResolvedValue({ ok: false, error: 'not-found' });

  expect((await request('/api/shows/99999')).status).toBe(404);
  expect((await request('/api/shows/abc')).status).toBe(400);
  expect(findShow).toHaveBeenCalledTimes(1);
});
