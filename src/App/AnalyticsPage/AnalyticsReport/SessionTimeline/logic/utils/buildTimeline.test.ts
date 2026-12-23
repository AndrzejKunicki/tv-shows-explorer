import { buildTimeline } from './buildTimeline';

const at = (minutes: number) => new Date(2026, 11, 23, 14, minutes, 5).getTime();
const event = (name: string, minutes: number, flags = {}) => ({ name, at: at(minutes), props: {}, flags, visitorId: '3f9a1c42' });
const session = {
  visitorId: '3f9a1c42',
  startedAt: at(2),
  endedAt: at(20),
  events: [event('page_viewed', 2), event('logged_out', 20, { 'card-design': 'poster' })],
};

describe('buildTimeline', () => {
  it('gives a heading per visit and its events in words', () => {
    const [visit] = buildTimeline([session], false);

    expect(visit).toMatchObject({
      title: '23 Dec 2026, 14:02:05 – 14:20:05',
      meta: 'Browser 3f9a1c · card-design: poster',
    });
    expect(visit.events.map(({ time, text, kind }) => [time, text, kind])).toEqual([
      ['14:02:05', 'Opened the search page', 'page'],
      ['14:20:05', 'Logged out', 'account'],
    ]);
  });

  it('calls the browsers of the guests group guests', () => {
    const guestSession = { ...session, events: [event('page_viewed', 2)] };

    expect(buildTimeline([guestSession], true)[0].meta).toBe('Guest 3f9a1c');
  });
});
