import { makeShow } from '#src/api/testShows.ts';
import { fetchShow, TvmazeError } from '#src/api/tvmaze.ts';
import { cacheStorage } from '#src/storage/cache.ts';
import { findShow } from './findShow.ts';

vi.mock('#src/api/tvmaze.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('#src/api/tvmaze.ts')>();

  return { ...actual, fetchShow: vi.fn() };
});
const fetchShowMock = vi.mocked(fetchShow);

beforeEach(() => {
  cacheStorage.clear();
  fetchShowMock.mockReset().mockResolvedValue(makeShow(7, ['Drama']));
});

it('takes the show from TVmaze once and then from the cache', async () => {
  const first = await findShow(7);
  const second = await findShow(7);

  expect(first).toEqual({ ok: true, show: makeShow(7, ['Drama']) });
  expect(second).toEqual(first);
  expect(fetchShowMock).toHaveBeenCalledTimes(1);
});

it('answers not-found for a show TVmaze does not know', async () => {
  fetchShowMock.mockRejectedValue(new TvmazeError(404));

  expect(await findShow(99)).toEqual({ ok: false, error: 'not-found' });
});

it('passes other TVmaze errors on', async () => {
  fetchShowMock.mockRejectedValue(new TvmazeError(500));

  await expect(findShow(7)).rejects.toThrow('500');
});
