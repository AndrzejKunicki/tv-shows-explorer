import { useEffect, useRef } from 'react';
import { selectFavorites } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';

/** How loading the favorites went; the parent `Favorites` loads them and keeps this state. */
export type FavoritesLoadStatus = 'loading' | 'loaded' | 'failed';

const getMessage = (status: FavoritesLoadStatus, count: number) => {
  if (status === 'loading' && count === 0) {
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

export const usePresenter = (loadStatus: FavoritesLoadStatus) => {
  const shows = useAppSelector(selectFavorites);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keyboard focus moves into the panel when it opens
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const message = getMessage(loadStatus, shows.length);

  return { shows, message, closeRef };
};
