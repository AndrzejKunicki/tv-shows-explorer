import { GUESTS, analyticsStorage } from '#src/storage/analytics.ts';
import { ANALYTICS_EVENTS_LIMIT, ANALYTICS_SUBJECTS_LIMIT, recordAnalyticsEvents } from './recordAnalyticsEvents.ts';

const VISITOR_ID = 'bcfd8911-7183-4e44-a91c-f201e30b9e3e';
const OTHER_VISITOR_ID = 'f9361033-4fcc-49c5-bcc6-5bf006b27551';

const event = (name: string, at: number) => ({ name, at, props: {}, flags: { 'card-design': 'poster' } });

beforeEach(() => {
  analyticsStorage.clear();
});

it('saves a user\'s events under the email, in server time', () => {
  recordAnalyticsEvents('ann@x.io', { visitorId: VISITOR_ID, sentAt: 1_000, events: [event('page_viewed', 900)] }, 50_000);

  expect(analyticsStorage.list('ann@x.io')).toEqual([
    { name: 'page_viewed', at: 49_900, props: {}, flags: { 'card-design': 'poster' }, visitorId: VISITOR_ID },
  ]);
});

it('saves a guest\'s events in the guests group', () => {
  recordAnalyticsEvents(undefined, { visitorId: OTHER_VISITOR_ID, sentAt: 0, events: [event('page_viewed', 0)] }, 10);

  expect(analyticsStorage.list(GUESTS)).toHaveLength(1);
});

it('keeps the events in time order and only the latest ones', () => {
  const many = Array.from({ length: ANALYTICS_EVENTS_LIMIT }, (_, index) => event(`e${index}`, index));
  recordAnalyticsEvents('ann@x.io', { visitorId: VISITOR_ID, sentAt: 1_000, events: many }, 1_000);
  recordAnalyticsEvents('ann@x.io', { visitorId: VISITOR_ID, sentAt: 0, events: [event('last', 0)] }, 2_000);

  const events = analyticsStorage.list('ann@x.io');

  expect(events).toHaveLength(ANALYTICS_EVENTS_LIMIT);
  expect(events[0].name).toBe('e1');
  expect(events.at(-1)?.name).toBe('last');
});

it('forgets the least recently active subject past the limit of subjects', () => {
  for (let index = 0; index < ANALYTICS_SUBJECTS_LIMIT; index += 1) {
    // user0 is active last of all, user1 first
    const at = index === 0 ? 5_000 : index;
    recordAnalyticsEvents(`user${index}@x.io`, { visitorId: VISITOR_ID, sentAt: 0, events: [event('page_viewed', 0)] }, at);
  }

  recordAnalyticsEvents('new@x.io', { visitorId: OTHER_VISITOR_ID, sentAt: 0, events: [event('page_viewed', 0)] }, 9_000);

  const subjects = analyticsStorage.subjects();

  expect(subjects).toHaveLength(ANALYTICS_SUBJECTS_LIMIT);
  expect(subjects).not.toContain('user1@x.io');
  expect(subjects).toContain('user0@x.io');
  expect(subjects).toContain('new@x.io');
});

it('ignores an empty batch: it creates no subject', () => {
  recordAnalyticsEvents('ann@x.io', { visitorId: VISITOR_ID, sentAt: 0, events: [] }, 10);

  expect(analyticsStorage.subjects()).toEqual([]);
});
