import { ANONYMOUS, analyticsStorage } from '#src/storage/analytics.ts';
import { ANALYTICS_EVENTS_LIMIT, recordAnalyticsEvents } from './recordAnalyticsEvents.ts';

const event = (name: string, at: number) => ({ name, at, props: {}, flags: { 'card-design': 'poster' } });

describe('recordAnalyticsEvents', () => {
  beforeEach(() => {
    analyticsStorage.clear();
  });

  it('saves a user\'s events under the email, in server time', () => {
    recordAnalyticsEvents('ann@x.io', { visitorId: 'v1', sentAt: 1_000, events: [event('page_viewed', 900)] }, 50_000);

    expect(analyticsStorage.list('ann@x.io')).toEqual([
      { name: 'page_viewed', at: 49_900, props: {}, flags: { 'card-design': 'poster' }, visitorId: 'v1' },
    ]);
  });

  it('saves a guest\'s events in the anonymous group', () => {
    recordAnalyticsEvents(undefined, { visitorId: 'v2', sentAt: 0, events: [event('page_viewed', 0)] }, 10);

    expect(analyticsStorage.list(ANONYMOUS)).toHaveLength(1);
  });

  it('keeps the events in time order and only the latest ones', () => {
    const many = Array.from({ length: ANALYTICS_EVENTS_LIMIT }, (_, index) => event(`e${index}`, index));
    recordAnalyticsEvents('ann@x.io', { visitorId: 'v1', sentAt: 1_000, events: many }, 1_000);
    recordAnalyticsEvents('ann@x.io', { visitorId: 'v1', sentAt: 0, events: [event('last', 0)] }, 2_000);

    const events = analyticsStorage.list('ann@x.io');

    expect(events).toHaveLength(ANALYTICS_EVENTS_LIMIT);
    expect(events[0].name).toBe('e1');
    expect(events.at(-1)?.name).toBe('last');
  });
});
