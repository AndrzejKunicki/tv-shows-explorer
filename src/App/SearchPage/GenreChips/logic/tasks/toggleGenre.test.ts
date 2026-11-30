import { initialState, type ShowsState } from '@src/store/shows/showsSlice';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import { toggleGenre } from './toggleGenre';

vi.mock('@src/tasks/loadResults', () => ({ loadResults: vi.fn().mockResolvedValue({ error: null }) }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(showsStore);
const state = (fields: Partial<ShowsState>): ShowsState => ({ ...initialState, ...fields });

describe('toggleGenre', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('selects a genre and loads the first page of its results', async () => {
    store.get.mockReturnValue(state({ selectedGenre: null, page: 3 }));

    const result = await toggleGenre('Drama');

    expect(result).toEqual({ error: null });
    expect(store.set).toHaveBeenCalledWith({ selectedGenre: 'Drama', page: 1 });
    expect(loadResults).toHaveBeenCalledTimes(1);
  });

  it('switches to another genre', async () => {
    store.get.mockReturnValue(state({ selectedGenre: 'Drama' }));

    await toggleGenre('Comedy');

    expect(store.set).toHaveBeenCalledWith({ selectedGenre: 'Comedy', page: 1 });
  });

  it('shows all genres again when the selected genre is clicked', async () => {
    store.get.mockReturnValue(state({ selectedGenre: 'Drama' }));

    await toggleGenre('Drama');

    expect(store.set).toHaveBeenCalledWith({ selectedGenre: null, page: 1 });
    expect(loadResults).toHaveBeenCalledTimes(1);
  });
});
