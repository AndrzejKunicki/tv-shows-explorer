import { analyticsStorage } from './analytics.ts';

const event = { name: 'search_completed', at: 1, props: { query: 'lost' }, visitorId: 'v1', flags: {} };

describe('analyticsStorage', () => {
  beforeEach(() => {
    analyticsStorage.clear();
  });

  it('keeps the events of each subject', () => {
    analyticsStorage.set('ann@x.io', [event]);

    expect(analyticsStorage.list('ann@x.io')).toEqual([event]);
    expect(analyticsStorage.list('bob@x.io')).toEqual([]);
    expect(analyticsStorage.subjects()).toEqual(['ann@x.io']);
  });

  it('forgets one subject', () => {
    analyticsStorage.set('ann@x.io', [event]);
    analyticsStorage.set('bob@x.io', [event]);
    analyticsStorage.remove('ann@x.io');

    expect(analyticsStorage.subjects()).toEqual(['bob@x.io']);
  });

  it('forgets everything on clear', () => {
    analyticsStorage.set('ann@x.io', [event]);
    analyticsStorage.clear();

    expect(analyticsStorage.subjects()).toEqual([]);
  });
});
