import type { RefObject } from 'react';
import type { Show } from '@src/api/types';
import type { FavoritePlace } from '@src/tasks/analyticsEvents';
import { selectIsFavorite } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';
import { useFavoriteClick } from './useFavoriteClick';

export interface FavoriteStarProps {
  show: Show;
  /** Where the star is (for analytics: which part of the app leads to favorites). */
  place: FavoritePlace;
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

export const usePresenter = ({ show, place }: FavoriteStarProps): FavoriteStarPresenter => {
  const isFavorite = useAppSelector((state) => selectIsFavorite(state, show.id));
  // What a click does (toggle with the flight and the toast, or login for a guest) is its own hook
  const { isPending, isFilling, buttonRef, handleClick } = useFavoriteClick(show, place);
  const label = isFavorite ? `Remove ${show.name} from favorites` : `Add ${show.name} to favorites`;

  return { isFavorite, isPending, isFilling, label, buttonRef, handleClick };
};
