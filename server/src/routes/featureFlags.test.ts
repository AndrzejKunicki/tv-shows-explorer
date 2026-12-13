import { listFeatureFlags } from '#src/tasks/listFeatureFlags.ts';
import { setFeatureFlag } from '#src/tasks/setFeatureFlag.ts';
import { request } from '#src/testServer.ts';

vi.mock('#src/tasks/listFeatureFlags.ts', () => ({ listFeatureFlags: vi.fn() }));
vi.mock('#src/tasks/setFeatureFlag.ts', () => ({ setFeatureFlag: vi.fn() }));

describe('feature flag routes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/feature-flags returns all flags, never from a cache', async () => {
    vi.mocked(listFeatureFlags).mockReturnValue({ 'card-design': 'poster' });

    const response = await request('/api/feature-flags');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ flags: { 'card-design': 'poster' } });
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('GET /api/feature-flags/set changes a flag with the values from the address', async () => {
    vi.mocked(setFeatureFlag).mockReturnValue({ ok: true, name: 'card-design', value: 'poster' });

    const response = await request('/api/feature-flags/set?name=card-design&value=poster&key=admin');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: 'card-design', value: 'poster' });
    expect(setFeatureFlag).toHaveBeenCalledWith('card-design', 'poster', 'admin');
  });

  it.each([
    [{ ok: false, error: 'forbidden' } as const, 403, 'Wrong admin key'],
    [{ ok: false, error: 'unknown-flag' } as const, 404, 'Unknown feature flag: dark-mode'],
    [{ ok: false, error: 'invalid-value', values: ['classic', 'poster'] } as const, 400, 'The value must be one of: classic, poster'],
  ])('answers %o with %i', async (result, status, error) => {
    vi.mocked(setFeatureFlag).mockReturnValue(result);

    const response = await request('/api/feature-flags/set?name=dark-mode&value=on');

    expect(response.status).toBe(status);
    expect(response.body).toEqual({ error });
    expect(setFeatureFlag).toHaveBeenCalledWith('dark-mode', 'on', '');
  });
});
