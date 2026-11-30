import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import { typeQuery } from './typeQuery';

vi.mock('@src/api/showsApi', () => ({ abortSearch: vi.fn() }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { setDraft: vi.fn(), getSearchParams: vi.fn() } }));

describe('typeQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(showsStore.getSearchParams).mockReturnValue({ query: 'lost', genre: null, sort: 'relevance', page: 2 });
  });

  it('stores the typed text and aborts the outdated search request of another query', () => {
    typeQuery('lost in');

    expect(showsStore.setDraft).toHaveBeenCalledWith('lost in');
    expect(abortSearch).toHaveBeenCalledTimes(1);
  });

  it('keeps the request in flight when the query stays the same (a space typed at the end)', () => {
    typeQuery('lost ');

    expect(showsStore.setDraft).toHaveBeenCalledWith('lost ');
    expect(abortSearch).not.toHaveBeenCalled();
  });
});
