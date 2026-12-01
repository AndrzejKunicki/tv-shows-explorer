import { useEffect, useRef, useState, type RefObject } from 'react';
import { selectFavoriteCount } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';
import type { FavoritesLoadStatus } from '@src/App/SearchPage/Favorites/FavoritesPanel/logic/usePresenter';
import { loadFavorites } from './tasks/loadFavorites';

/** What the `Favorites` view gets: the counter button and whether its list is open. */
export interface FavoritesPresenter {
  count: number;
  isOpen: boolean;
  loadStatus: FavoritesLoadStatus;
  buttonRef: RefObject<HTMLButtonElement | null>;
  buttonLabel: string;
  handleToggle: () => void;
  handleClose: () => void;
}

export const usePresenter = (): FavoritesPresenter => {
  const count = useAppSelector(selectFavoriteCount);
  // Whether the list is open is UI state of this component only
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Closing returns keyboard focus to the button that opened the list
  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  // Loading and its error are needed only by this button and its list, so they live here, not in the store
  const [loadStatus, setLoadStatus] = useState<FavoritesLoadStatus>('loading');

  // The count is needed right away, so the favorites are loaded on mount.
  // The result of an unmounted component (e.g. the first mount in StrictMode) is ignored.
  useEffect(() => {
    let isCurrent = true;

    loadFavorites().then((result) => {
      if (isCurrent) {
        setLoadStatus(result.error === undefined ? 'loaded' : 'failed');
      }
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  // Escape closes the open list (a window event is an external source)
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const handleToggle = () => setIsOpen((open) => !open);
  const handleClose = close;
  const buttonLabel = `Favorites: ${count} ${count === 1 ? 'show' : 'shows'}`;

  return { count, isOpen, loadStatus, buttonRef, buttonLabel, handleToggle, handleClose };
};
