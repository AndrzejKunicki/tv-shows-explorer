import { useAppSelector } from '@src/store/hooks';
import { selectGenres, selectSelectedGenre } from '@src/store/shows/selectors';
import { showAllGenres } from './tasks/showAllGenres';
import { toggleGenre } from './tasks/toggleGenre';
import { trackSearchResult } from '@src/tasks/trackSearchResult';

/** What the `GenreChips` view gets: the genres to offer and the selected one. */
export interface GenreChipsPresenter {
  genres: string[];
  selectedGenre: string | null;
  handleSelect: (genre: string) => Promise<void>;
  handleReset: () => Promise<void>;
}

export const usePresenter = (): GenreChipsPresenter => {
  const genres = useAppSelector(selectGenres);
  const selectedGenre = useAppSelector(selectSelectedGenre);

  const handleSelect = async (genre: string) => {
    const result = await toggleGenre(genre);
    trackSearchResult('genre', result);
  };
  const handleReset = async () => {
    const result = await showAllGenres();
    trackSearchResult('genre', result);
  };

  return { genres, selectedGenre, handleSelect, handleReset };
};
