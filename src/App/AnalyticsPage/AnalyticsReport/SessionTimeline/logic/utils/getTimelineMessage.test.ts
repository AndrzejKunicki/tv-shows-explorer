import { getTimelineMessage } from './getTimelineMessage';

describe('getTimelineMessage', () => {
  it('tells what to do, that it loads, and about errors', () => {
    expect(getTimelineMessage('idle', null, 0)).toBe('Choose a user, or the guests, to see what they did.');
    expect(getTimelineMessage('loading', null, 0)).toBe('Loading the history…');
    expect(getTimelineMessage('failed', 'No analytics for this user', 0)).toBe(
      'Could not load the history: No analytics for this user',
    );
  });

  it('has nothing to say when there are visits', () => {
    expect(getTimelineMessage('ready', null, 0)).toBe('No events yet.');
    expect(getTimelineMessage('ready', null, 2)).toBeNull();
  });
});
