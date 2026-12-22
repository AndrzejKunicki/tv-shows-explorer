import type { FavoritesStatus } from '@src/store/favorites/favoritesSlice';
import type { UserStatus } from '@src/store/user/userSlice';

/** The message of the favorites panel: log in, loading, failed or empty; null when the list speaks for itself. */
export const getFavoritesMessage = (userStatus: UserStatus, status: FavoritesStatus, count: number) => {
  if (userStatus === 'guest') {
    return 'Log in to keep your favorite shows.';
  }
  if ((userStatus === 'checking' || status === 'loading') && count === 0) {
    return 'Loading favorites…';
  }
  if (status === 'failed') {
    return 'Could not load favorites. Try again later.';
  }
  if (count === 0) {
    return 'No favorites yet. Tap the star on any show to add it.';
  }

  return null;
};
