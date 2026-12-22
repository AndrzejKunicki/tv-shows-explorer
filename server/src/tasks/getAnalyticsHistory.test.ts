import { analyticsStorage } from '#src/storage/analytics.ts';
import { getAnalyticsHistory } from './getAnalyticsHistory.ts';

describe('getAnalyticsHistory', () => {
  beforeEach(() => {
    analyticsStorage.clear();
  });

  it('gives the sessions of the subject', () => {
    analyticsStorage.set('ann@x.io', [{ name: 'page_viewed', at: 5, props: {}, visitorId: 'v1', flags: {} }]);

    expect(getAnalyticsHistory('ann@x.io')).toEqual([
      { visitorId: 'v1', startedAt: 5, endedAt: 5, events: [expect.objectContaining({ name: 'page_viewed' })] },
    ]);
  });

  it('gives undefined for a subject without events', () => {
    expect(getAnalyticsHistory('nobody@x.io')).toBeUndefined();
  });
});
