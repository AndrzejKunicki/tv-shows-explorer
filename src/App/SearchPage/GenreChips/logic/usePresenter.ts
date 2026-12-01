import { useAppSelector } from '@src/store/hooks';
import { selectGenres, selectSelectedGenre } from '@src/store/shows/selectors';
import { showAllGenres } from './tasks/showAllGenres';
import { toggleGenre } from './tasks/toggleGenre';

/** What the `GenreChips` view gets: the genres to offer and the selected one. */
export interface GenreChipsPresenter {
  genres: string[];
  selectedGenre: string | null;
  handleSelect: (genre: string) => void;
  handleReset: () => void;
}

export const usePresenter = (): GenreChipsPresenter => {
  const genres = useAppSelector(selectGenres);
  const selectedGenre = useAppSelector(selectSelectedGenre);

  const handleSelect = (genre: string) => {
    toggleGenre(genre);
  };
  const handleReset = () => {
    showAllGenres();
  };

  return { genres, selectedGenre, handleSelect, handleReset };
};
