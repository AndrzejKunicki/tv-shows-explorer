import { selectAiringToday, selectFeedStatus, selectHiddenGems, selectTopRated } from './selectors';
import { discoverState, withPoster } from './testState';

const shows = (count: number) => Array.from({ length: count }, (_, index) => withPoster(index + 1, 8));

describe('discover selectors', () => {
  it('return the rows as the server sent them', () => {
    const state = discoverState({ airingToday: shows(2), topRated: shows(3), hiddenGems: shows(4) });

    expect(selectAiringToday(state)).toHaveLength(2);
    expect(selectTopRated(state)).toHaveLength(3);
    expect(selectHiddenGems(state)).toHaveLength(4);
  });

  it('return the status of a feed', () => {
    const state = discoverState({ hiddenGems: shows(1) });

    expect(selectFeedStatus(state, 'hiddenGems')).toBe('succeeded');
    expect(selectFeedStatus(state, 'topRated')).toBe('idle');
  });
});
