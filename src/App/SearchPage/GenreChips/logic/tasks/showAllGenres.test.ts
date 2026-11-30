import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import { showAllGenres } from './showAllGenres';

vi.mock('@src/tasks/loadResults', () => ({ loadResults: vi.fn().mockResolvedValue({ error: null }) }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { setGenre: vi.fn(), setPage: vi.fn() } }));

describe('showAllGenres', () => {
  it('removes the genre filter and loads the first page', async () => {
    const result = await showAllGenres();

    expect(result).toEqual({ error: null });
    expect(showsStore.setGenre).toHaveBeenCalledWith(null);
    expect(showsStore.setPage).toHaveBeenCalledWith(1);
    expect(loadResults).toHaveBeenCalledTimes(1);
  });
});
