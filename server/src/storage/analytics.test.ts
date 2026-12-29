import { analyticsStorage } from './analytics.ts';

const VISITOR_ID = 'deba53c3-f25d-43a2-9f3e-e58a9f903e46';

const event = { name: 'search_completed', at: 1, props: { query: 'lost' }, visitorId: VISITOR_ID, flags: {} };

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
