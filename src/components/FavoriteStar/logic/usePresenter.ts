import { useRef, useState, type RefObject } from 'react';
import type { Show } from '@src/api/types';
import { selectIsFavorite } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';
import { showToast } from './tasks/showToast';
import type { TaskResult } from '@src/tasks/types';
import { toggleFavorite } from './tasks/toggleFavorite';
import { flyToFavorites } from './flyToFavorites';

/** The toggle result as a toast: `data` tells whether the show is a favorite now. */
const toToastMessage = (name: string, result: TaskResult<boolean>) => {
  if (result.error !== undefined) {
    return `Could not update favorites: ${result.error}`;
  }

  return result.data ? `"${name}" added to favorites` : `"${name}" removed from favorites`;
};

export interface FavoriteStarProps {
  show: Show;
}

/** What the `FavoriteStar` view gets: the star state, its label and the click handler. */
export interface FavoriteStarPresenter {
  isFavorite: boolean;
  isPending: boolean;
  isFilling: boolean;
  label: string;
  buttonRef: RefObject<HTMLButtonElement | null>;
  handleClick: () => Promise<void>;
}

export const usePresenter = ({ show }: FavoriteStarProps): FavoriteStarPresenter => {
  const isFavorite = useAppSelector((state) => selectIsFavorite(state, show.id));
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
    if (isPending) {
      return;
    }

    setIsPending(true);

    try {
      // A confirmed add flies the star to the counter first; the count and the toast change once it has arrived
      const result = await toggleFavorite(show, flyStar);
      const message = toToastMessage(show.name, result);
      showToast(message, result.error === undefined ? 'success' : 'error');
    } finally {
      setIsPending(false);
    }
  };
  const label = isFavorite ? `Remove ${show.name} from favorites` : `Add ${show.name} to favorites`;

  return { isFavorite, isPending, isFilling, label, buttonRef, handleClick };
};
