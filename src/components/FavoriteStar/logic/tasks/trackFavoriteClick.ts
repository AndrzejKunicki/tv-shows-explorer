import type { Show } from '@src/api/types';
import type { FavoritePlace } from '@src/tasks/analyticsEvents';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import type { TaskResult } from '@src/tasks/types';

/**
 * Records a click on a favorite star: added or removed (`data` tells whether the show is a favorite now),
 * failed, the session ended, or a guest sent to log in (`'guest'`).
 */
export const trackFavoriteClick = (show: Show, place: FavoritePlace, result: TaskResult<boolean> | 'guest') => {
  const props = { showId: show.id, showName: show.name, place };
  if (result === 'guest') {
    trackEvent('favorite_guest_sent_to_login', props);

    return;
  }
  if (result.error === SESSION_ENDED) {
    trackEvent('session_ended', {});

    return;
  }
  if (result.error !== undefined) {
    trackEvent('favorite_failed', { ...props, error: result.error });

    return;
  }

  trackEvent(result.data ? 'favorite_added' : 'favorite_removed', props);
};
