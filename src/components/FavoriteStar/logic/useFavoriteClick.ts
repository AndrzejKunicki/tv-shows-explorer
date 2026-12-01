import { useRef, useState, type RefObject } from 'react';
import { useNavigate } from 'react-router';
import type { Show } from '@src/api/types';
import { useAppSelector } from '@src/store/hooks';
import { selectUserStatus } from '@src/store/user/selectors';
import { SESSION_ENDED } from '@src/tasks/endSession';
import type { TaskResult } from '@src/tasks/types';
import { showToast } from './tasks/showToast';
import { toggleFavorite } from './tasks/toggleFavorite';
import { flyToFavorites } from './flyToFavorites';

/** The toggle result as a toast: `data` tells whether the show is a favorite now. */
const toToastMessage = (name: string, result: TaskResult<boolean>) => {
  if (result.error === SESSION_ENDED) {
    return 'Your session has ended. Log in again';
  }
  if (result.error !== undefined) {
    return `Could not update favorites: ${result.error}`;
  }

  return result.data ? `"${name}" added to favorites` : `"${name}" removed from favorites`;
};

export interface FavoriteClick {
  isPending: boolean;
  isFilling: boolean;
  buttonRef: RefObject<HTMLButtonElement | null>;
  handleClick: () => Promise<void>;
}

/** What a click on the star does: toggles the favorite (with the flight and the toast) or sends a guest to log in. */
export const useFavoriteClick = (show: Show): FavoriteClick => {
  const navigate = useNavigate();
  const userStatus = useAppSelector(selectUserStatus);
  // Ignores more clicks until the toast is shown (request + flight). Not `disabled`: it would lose keyboard focus
  const [isPending, setIsPending] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The star on the card fills up like a liquid while its copy is flying to the counter
  const [isFilling, setIsFilling] = useState(false);

  const flyStar = async () => {
    setIsFilling(true);
    await flyToFavorites(buttonRef.current);
    setIsFilling(false);
  };

  const handleClick = async () => {
    // While the saved session is being checked it is not known yet whether the user may add favorites
    if (isPending || userStatus === 'checking') {
      return;
    }
    // A guest cannot add favorites: the star leads to the login page
    if (userStatus === 'guest') {
      showToast('Log in to add shows to your favorites', 'error');
      navigate('/login');

      return;
    }

    setIsPending(true);

    try {
      // A confirmed add flies the star to the counter first; the count and the toast change once it has arrived
      const result = await toggleFavorite(show, flyStar);
      const message = toToastMessage(show.name, result);
      showToast(message, result.error === undefined ? 'success' : 'error');
      if (result.error === SESSION_ENDED) {
        navigate('/login');
      }
    } finally {
      setIsPending(false);
    }
  };

  return { isPending, isFilling, buttonRef, handleClick };
};
