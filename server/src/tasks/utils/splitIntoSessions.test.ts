import { SESSION_GAP_MS, splitIntoSessions } from './splitIntoSessions.ts';

const event = (at: number, visitorId = 'v1') => ({ name: 'page_viewed', at, props: {}, visitorId, flags: {} });

describe('splitIntoSessions', () => {
  it('starts a new session after a long pause, the newest first', () => {
    const sessions = splitIntoSessions([event(0), event(1_000), event(1_000 + SESSION_GAP_MS + 1)]);

    expect(sessions.map((session) => [session.startedAt, session.endedAt, session.events.length])).toEqual([
      [1_000 + SESSION_GAP_MS + 1, 1_000 + SESSION_GAP_MS + 1, 1],
      [0, 1_000, 2],
    ]);
  });

  it('keeps the visits of different browsers apart, even at the same time', () => {
    const sessions = splitIntoSessions([event(0, 'g1'), event(10, 'g2'), event(20, 'g1')]);

    expect(sessions.map((session) => [session.visitorId, session.events.length])).toEqual([
      ['g2', 1],
      ['g1', 2],
    ]);
  });

  it('gives no sessions without events', () => {
    expect(splitIntoSessions([])).toEqual([]);
  });
});
