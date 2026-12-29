import { analyticsStorage } from '#src/storage/analytics.ts';
import { getAnalyticsHistory } from './getAnalyticsHistory.ts';

const VISITOR_ID = 'a1920b97-9328-4f48-b204-d006a85295b0';

beforeEach(() => {
  analyticsStorage.clear();
});

it('gives the sessions of the subject', () => {
  analyticsStorage.set('ann@x.io', [{ name: 'page_viewed', at: 5, props: {}, visitorId: VISITOR_ID, flags: {} }]);

  expect(getAnalyticsHistory('ann@x.io')).toEqual([
    { visitorId: VISITOR_ID, startedAt: 5, endedAt: 5, events: [expect.objectContaining({ name: 'page_viewed' })] },
  ]);
});

it('gives undefined for a subject without events', () => {
  expect(getAnalyticsHistory('nobody@x.io')).toBeUndefined();
});
