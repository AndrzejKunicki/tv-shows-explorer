import { useEffect, useRef, type RefObject } from 'react';
import type { Show } from '@src/api/types';
import type { FavoritesStatus } from '@src/store/favorites/favoritesSlice';
import { selectFavorites, selectFavoritesStatus } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';
import { selectUserStatus } from '@src/store/user/selectors';
import type { UserStatus } from '@src/store/user/userSlice';

const getMessage = (userStatus: UserStatus, status: FavoritesStatus, count: number) => {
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

export interface FavoritesPanelProps {
  onClose: () => void;
}

/** What the `FavoritesPanel` view gets: the shows to list, the message to show and whether to offer logging in. */
export interface FavoritesPanelPresenter {
  shows: Show[];
  message: string | null;
  isGuest: boolean;
  closeRef: RefObject<HTMLButtonElement | null>;
}

export const usePresenter = (): FavoritesPanelPresenter => {
  const shows = useAppSelector(selectFavorites);
  const status = useAppSelector(selectFavoritesStatus);
  const userStatus = useAppSelector(selectUserStatus);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keyboard focus moves into the panel when it opens
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const message = getMessage(userStatus, status, shows.length);
  const isGuest = userStatus === 'guest';

  return { shows, message, isGuest, closeRef };
};
