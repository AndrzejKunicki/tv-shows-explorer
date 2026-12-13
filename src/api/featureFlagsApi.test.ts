import { fetchFeatureFlags } from './featureFlagsApi';
import { request } from './request';

vi.mock('./request', () => ({ request: vi.fn() }));

describe('feature flags api', () => {
  it('returns the flags sent by the server', async () => {
    vi.mocked(request).mockResolvedValue({ flags: { 'card-design': 'poster' } });

    expect(await fetchFeatureFlags()).toEqual({ 'card-design': 'poster' });
    expect(request).toHaveBeenCalledWith('/api/feature-flags');
  });
});
