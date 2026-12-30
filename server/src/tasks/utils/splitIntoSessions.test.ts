import { SESSION_GAP_MS, splitIntoSessions } from './splitIntoSessions.ts';

const VISITOR_ID = '188ff40a-f5f1-47d6-8ab1-5362c475f7d0';
const GUEST_VISITOR_ID = 'd1f4252d-1ba0-4daf-b766-6684d17334be';
const OTHER_GUEST_VISITOR_ID = 'c94ae9d6-fafd-443f-b82e-3cc72256d673';

const event = (at: number, visitorId = VISITOR_ID) => ({ name: 'page_viewed', at, props: {}, visitorId, flags: {} });

it('starts a new session after a long pause, the newest first', () => {
  const sessions = splitIntoSessions([event(0), event(1_000), event(1_000 + SESSION_GAP_MS + 1)]);

  expect(sessions.map((session) => [session.startedAt, session.endedAt, session.events.length])).toEqual([
    [1_000 + SESSION_GAP_MS + 1, 1_000 + SESSION_GAP_MS + 1, 1],
    [0, 1_000, 2],
  ]);
});

it('keeps the visits of different browsers apart, even at the same time', () => {
  const sessions = splitIntoSessions([event(0, GUEST_VISITOR_ID), event(10, OTHER_GUEST_VISITOR_ID), event(20, GUEST_VISITOR_ID)]);

  expect(sessions.map((session) => [session.visitorId, session.events.length])).toEqual([
    [OTHER_GUEST_VISITOR_ID, 1],
    [GUEST_VISITOR_ID, 2],
  ]);
});

it('gives no sessions without events', () => {
  expect(splitIntoSessions([])).toEqual([]);
});
