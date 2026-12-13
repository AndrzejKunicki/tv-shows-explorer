import { fetchFeatureFlags } from '@src/api/featureFlagsApi';
import { featureFlagsStore } from '@src/store/featureFlags/featureFlagsStore';
import { loadFeatureFlags } from './loadFeatureFlags';

vi.mock('@src/api/featureFlagsApi', () => ({ fetchFeatureFlags: vi.fn() }));
vi.mock('@src/store/featureFlags/featureFlagsStore', () => ({ featureFlagsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(featureFlagsStore);

describe('loadFeatureFlags', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    store.get.mockReturnValue({ values: { 'card-design': 'classic' } });
  });

  it('stores the flags when a value changed', async () => {
    vi.mocked(fetchFeatureFlags).mockResolvedValue({ 'card-design': 'poster' });

    const result = await loadFeatureFlags();

    expect(result).toEqual({});
    expect(store.set).toHaveBeenCalledWith({ values: { 'card-design': 'poster' } });
  });

  it('stores nothing when the flags are the same, and notices a flag that appeared', async () => {
    vi.mocked(fetchFeatureFlags).mockResolvedValueOnce({ 'card-design': 'classic' });
    await loadFeatureFlags();

    expect(store.set).not.toHaveBeenCalled();

    vi.mocked(fetchFeatureFlags).mockResolvedValueOnce({ 'card-design': 'classic', 'new-flag': 'on' });
    await loadFeatureFlags();

    expect(store.set).toHaveBeenCalledTimes(1);
  });

  it('keeps the flags and returns the error when the server cannot be reached', async () => {
    vi.mocked(fetchFeatureFlags).mockRejectedValue(new Error('offline'));

    expect(await loadFeatureFlags()).toEqual({ error: 'offline' });
    expect(store.set).not.toHaveBeenCalled();
  });
});
