import { initialState, type ShowsState } from '@src/store/shows/showsSlice';
import { showsStore } from '@src/store/shows/showsStore';
import { loadResults } from '@src/tasks/loadResults';
import { goToPreviousPage } from './goToPreviousPage';

vi.mock('@src/tasks/loadResults', () => ({ loadResults: vi.fn().mockResolvedValue({ error: null }) }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(showsStore);
const state = (fields: Partial<ShowsState>): ShowsState => ({ ...initialState, ...fields });

describe('goToPreviousPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('switches to the previous page and loads it', async () => {
    store.get.mockReturnValue(state({ page: 2, pageCount: 2 }));

    const result = await goToPreviousPage();

    expect(result).toEqual({ error: null });
    expect(store.set).toHaveBeenCalledWith({ page: 1 });
    expect(loadResults).toHaveBeenCalledTimes(1);
  });

  it('does not go before the first page', async () => {
    store.get.mockReturnValue(state({ page: 1, pageCount: 2 }));

    await goToPreviousPage();

    expect(store.set).not.toHaveBeenCalled();
    expect(loadResults).not.toHaveBeenCalled();
  });
});
