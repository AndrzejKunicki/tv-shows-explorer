import { makeShow } from '@src/store/shows/testShows';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import { trackFavoriteClick } from './trackFavoriteClick';

vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const show = { ...makeShow(7, []), name: 'Lost' };
const props = { showId: 7, showName: 'Lost', place: 'discover' };

describe('trackFavoriteClick', () => {
  beforeEach(() => {
    vi.mocked(trackEvent).mockClear();
  });

  it.each([
    [{ data: true }, 'favorite_added', props],
    [{ data: false }, 'favorite_removed', props],
    [{ error: 'API error: 502' }, 'favorite_failed', { ...props, error: 'API error: 502' }],
    [{ error: SESSION_ENDED }, 'session_ended', {}],
    ['guest', 'favorite_guest_sent_to_login', props],
  ] as const)('records %o as %s', (result, name, expected) => {
    trackFavoriteClick(show, 'discover', result);

    expect(trackEvent).toHaveBeenCalledWith(name, expected);
  });
});
