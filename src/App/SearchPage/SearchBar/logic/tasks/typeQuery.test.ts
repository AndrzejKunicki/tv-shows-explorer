import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import { typeQuery } from './typeQuery';

vi.mock('@src/api/showsApi', () => ({ abortSearch: vi.fn() }));
vi.mock('@src/store/shows/showsStore', () => ({
  showsStore: { getDraft: vi.fn(), setDraft: vi.fn(), getSearchParams: vi.fn() },
}));

describe('typeQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(showsStore.getDraft).mockReturnValue('lost');
    vi.mocked(showsStore.getSearchParams).mockReturnValue({ query: 'lost', genre: null, sort: 'relevance', page: 2 });
  });

  it('stores the typed text and aborts the outdated search request of another query', () => {
    const result = typeQuery('lost in');

    expect(showsStore.setDraft).toHaveBeenCalledWith('lost in');
    expect(abortSearch).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ hasQueryChanged: true });
  });

  it('ignores a space typed at the end: the query stays, and so does the request in flight', () => {
    const result = typeQuery('lost ');

    expect(showsStore.setDraft).toHaveBeenCalledWith('lost ');
    expect(abortSearch).not.toHaveBeenCalled();
    expect(result).toEqual({ hasQueryChanged: false });
  });

  it('keeps the request in flight when the text goes back to the shown query (a letter, then Backspace)', () => {
    vi.mocked(showsStore.getDraft).mockReturnValue('lostx');

    const result = typeQuery('lost');

    expect(abortSearch).not.toHaveBeenCalled();
    expect(result).toEqual({ hasQueryChanged: true });
  });
});
