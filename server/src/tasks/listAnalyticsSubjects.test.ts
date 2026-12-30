import { GUESTS, analyticsStorage } from '#src/storage/analytics.ts';
import { listAnalyticsSubjects } from './listAnalyticsSubjects.ts';

const VISITOR_ID = '0b59351d-f95c-4afb-a83b-d10fe770d1f0';
const OTHER_VISITOR_ID = '8cd72f35-7c96-4bbc-8f0e-84111edc87f4';
const GUEST_VISITOR_ID = 'cf3a8995-6138-4a17-b0d9-168abc7b1361';
const OTHER_GUEST_VISITOR_ID = '86d0164f-dd21-47b3-8d1e-e99c75cdec41';

const event = (at: number, visitorId = VISITOR_ID) => ({ name: 'page_viewed', at, props: {}, visitorId, flags: {} });

beforeEach(() => {
  analyticsStorage.clear();
});

it('lists the users, the most recently active first', () => {
  analyticsStorage.set('ann@x.io', [event(1), event(5, OTHER_VISITOR_ID)]);
  analyticsStorage.set('bob@x.io', [event(9)]);

  expect(listAnalyticsSubjects()).toEqual({
    users: [
      { id: 'bob@x.io', eventCount: 1, visitorCount: 1, lastSeenAt: 9 },
      { id: 'ann@x.io', eventCount: 2, visitorCount: 2, lastSeenAt: 5 },
    ],
    guests: null,
  });
});

it('gives the guests group apart from the users', () => {
  analyticsStorage.set(GUESTS, [event(3, GUEST_VISITOR_ID), event(4, OTHER_GUEST_VISITOR_ID), event(7, GUEST_VISITOR_ID)]);

  expect(listAnalyticsSubjects()).toEqual({
    users: [],
    guests: { id: GUESTS, eventCount: 3, visitorCount: 2, lastSeenAt: 7 },
  });
});
