import { useEffect, useRef, useState, type RefObject } from 'react';
import { selectFavoriteCount } from '@src/store/favorites/selectors';
import { useAppSelector } from '@src/store/hooks';
import { trackEvent } from '@src/tasks/trackEvent';

/** What the `Favorites` view gets: the counter button and whether its list is open. */
export interface FavoritesPresenter {
  count: number;
  isOpen: boolean;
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

  const handleToggle = () => {
    if (!isOpen) {
      trackEvent('favorites_opened', { count });
    }
    setIsOpen(!isOpen);
  };
  const handleClose = close;
  const buttonLabel = `Favorites: ${count} ${count === 1 ? 'show' : 'shows'}`;

  return { count, isOpen, buttonRef, buttonLabel, handleToggle, handleClose };
};
