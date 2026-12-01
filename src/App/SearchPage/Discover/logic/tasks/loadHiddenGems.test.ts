import { fetchHiddenGems } from '@src/api/showsApi';
import { testShows } from '@src/store/shows/testShows';
import { loadHiddenGems } from './loadHiddenGems';

vi.mock('@src/api/showsApi', () => ({ fetchHiddenGems: vi.fn() }));

describe('loadHiddenGems', () => {
  it('returns the shows sent by the server', async () => {
    vi.mocked(fetchHiddenGems).mockResolvedValue(testShows);

    const result = await loadHiddenGems();

    expect(result).toEqual({ data: testShows });
  });

  it('returns the error', async () => {
    vi.mocked(fetchHiddenGems).mockRejectedValue(new Error('TVmaze API error: 503'));

    const result = await loadHiddenGems();

    expect(result).toEqual({ error: 'TVmaze API error: 503' });
  });
});
