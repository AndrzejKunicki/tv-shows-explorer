import { trackEvent } from './trackEvent';
import { trackSearchResult } from './trackSearchResult';

vi.mock('./trackEvent', () => ({ trackEvent: vi.fn() }));

const summary = { query: 'lost', genre: null, sort: 'relevance' as const, page: 1, pageCount: 2, total: 5 };

describe('trackSearchResult', () => {
  beforeEach(() => {
    vi.mocked(trackEvent).mockClear();
  });

  it('records the results shown and what started the search', () => {
    trackSearchResult('typing', { data: summary });

    expect(trackEvent).toHaveBeenCalledWith('search_results_shown', { trigger: 'typing', ...summary });
  });

  it('records a failed search', () => {
    trackSearchResult('genre', { error: 'API error: 502' });

    expect(trackEvent).toHaveBeenCalledWith('search_failed', { trigger: 'genre', error: 'API error: 502' });
  });

  it('records nothing when no new results came', () => {
    trackSearchResult('typing', { data: null });

    expect(trackEvent).not.toHaveBeenCalled();
  });
});
