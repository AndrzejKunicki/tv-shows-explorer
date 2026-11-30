import { initialState, type ShowsState } from '@src/store/shows/showsSlice';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import { goToNextPage } from './goToNextPage';

vi.mock('@src/tasks/loadResults', () => ({ loadResults: vi.fn().mockResolvedValue({ error: null }) }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(showsStore);
const state = (fields: Partial<ShowsState>): ShowsState => ({ ...initialState, ...fields });

describe('goToNextPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('switches to the next page and loads it', async () => {
    store.get.mockReturnValue(state({ page: 1, pageCount: 2 }));

    const result = await goToNextPage();

    expect(result).toEqual({ error: null });
    expect(store.set).toHaveBeenCalledWith({ page: 2 });
    expect(loadResults).toHaveBeenCalledTimes(1);
  });

  it('does not go past the last page', async () => {
    store.get.mockReturnValue(state({ page: 2, pageCount: 2 }));

    await goToNextPage();

    expect(store.set).not.toHaveBeenCalled();
    expect(loadResults).not.toHaveBeenCalled();
  });
});
