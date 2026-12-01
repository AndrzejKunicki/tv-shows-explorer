import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import { changeSort } from './changeSort';

vi.mock('@src/tasks/loadResults', () => ({ loadResults: vi.fn().mockResolvedValue({}) }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { set: vi.fn() } }));

describe('changeSort', () => {
  it('stores the sort order and loads the first page sorted that way', async () => {
    const result = await changeSort('rating');

    expect(result).toEqual({});
    expect(showsStore.set).toHaveBeenCalledWith({ sortBy: 'rating', page: 1 });
    expect(loadResults).toHaveBeenCalledTimes(1);
  });
});
