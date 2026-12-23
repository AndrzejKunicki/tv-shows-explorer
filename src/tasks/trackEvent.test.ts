import { queueAnalyticsEvent } from '@src/api/analyticsApi';
import { featureFlagsStore } from '@src/store/featureFlags/featureFlagsStore';
import { trackEvent } from './trackEvent';

vi.mock('@src/api/analyticsApi', () => ({ queueAnalyticsEvent: vi.fn() }));
vi.mock('@src/store/featureFlags/featureFlagsStore', () => ({ featureFlagsStore: { get: vi.fn() } }));

describe('trackEvent', () => {
  it('queues the event with its time and the feature flags the user saw', () => {
    vi.mocked(featureFlagsStore.get).mockReturnValue({ values: { 'card-design': 'poster' } });
    vi.spyOn(Date, 'now').mockReturnValue(1234);

    trackEvent('favorites_opened', { count: 2 });

    expect(queueAnalyticsEvent).toHaveBeenCalledWith({
      name: 'favorites_opened',
      at: 1234,
      props: { count: 2 },
      flags: { 'card-design': 'poster' },
    });
  });
});
