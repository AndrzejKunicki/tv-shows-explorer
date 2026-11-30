import { abortSearch } from '@src/api/showsApi';
import { initialState, type ShowsState } from '@src/store/shows/showsSlice';
import { showsStore } from '@src/store/shows/showsStore';
import { typeQuery } from './typeQuery';

vi.mock('@src/api/showsApi', () => ({ abortSearch: vi.fn() }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(showsStore);
const state = (fields: Partial<ShowsState>): ShowsState => ({ ...initialState, ...fields });

describe('typeQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    store.get.mockReturnValue(state({ draft: 'lost', query: 'lost' }));
  });

  it('stores the typed text and aborts the outdated search request of another query', () => {
    const result = typeQuery('lost in');

    expect(store.set).toHaveBeenCalledWith({ draft: 'lost in' });
    expect(abortSearch).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ hasQueryChanged: true });
  });

  it('ignores a space typed at the end: the query stays, and so does the request in flight', () => {
    const result = typeQuery('lost ');

    expect(store.set).toHaveBeenCalledWith({ draft: 'lost ' });
    expect(abortSearch).not.toHaveBeenCalled();
    expect(result).toEqual({ hasQueryChanged: false });
  });

  it('keeps the request in flight when the text goes back to the shown query (a letter, then Backspace)', () => {
    store.get.mockReturnValue(state({ draft: 'lostx', query: 'lost' }));

    const result = typeQuery('lost');

    expect(abortSearch).not.toHaveBeenCalled();
    expect(result).toEqual({ hasQueryChanged: true });
  });
});
