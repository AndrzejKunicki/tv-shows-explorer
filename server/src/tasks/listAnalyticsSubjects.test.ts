import { ANONYMOUS, analyticsStorage } from '#src/storage/analytics.ts';
import { listAnalyticsSubjects } from './listAnalyticsSubjects.ts';

const event = (at: number, visitorId = 'v1') => ({ name: 'page_viewed', at, props: {}, visitorId, flags: {} });

describe('listAnalyticsSubjects', () => {
  beforeEach(() => {
    analyticsStorage.clear();
  });

  it('lists the users, the most recently active first', () => {
    analyticsStorage.set('ann@x.io', [event(1), event(5, 'v2')]);
    analyticsStorage.set('bob@x.io', [event(9)]);

    expect(listAnalyticsSubjects()).toEqual({
      users: [
        { id: 'bob@x.io', eventCount: 1, visitorCount: 1, lastSeenAt: 9 },
        { id: 'ann@x.io', eventCount: 2, visitorCount: 2, lastSeenAt: 5 },
      ],
      anonymous: null,
    });
  });

  it('gives the anonymous group apart from the users', () => {
    analyticsStorage.set(ANONYMOUS, [event(3, 'g1'), event(4, 'g2'), event(7, 'g1')]);

    expect(listAnalyticsSubjects()).toEqual({
      users: [],
      anonymous: { id: ANONYMOUS, eventCount: 3, visitorCount: 2, lastSeenAt: 7 },
    });
  });
});
