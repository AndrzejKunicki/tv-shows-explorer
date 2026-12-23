import type { ChangeEvent } from 'react';
import type { SortBy } from '@src/api/types';
import { useAppSelector } from '@src/store/hooks';
import { selectSortBy } from '@src/store/shows/selectors';
import { changeSort } from './tasks/changeSort';
import { isSortBy } from './utils/isSortBy';
import { trackSearchResult } from '@src/tasks/trackSearchResult';

export const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'relevance', label: 'Best match' },
  { value: 'rating', label: 'Highest rated' },
];

/** What the `SortSelect` view gets: the selected value, the options and the handler. */
export interface SortSelectPresenter {
  value: string;
  options: { value: string; label: string }[];
  handleChange: (event: ChangeEvent<HTMLSelectElement>) => Promise<void>;
}

export const usePresenter = (): SortSelectPresenter => {
  const value = useAppSelector(selectSortBy);

  const handleChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    if (!isSortBy(event.target.value, SORT_OPTIONS)) {
      return;
    }

    const result = await changeSort(event.target.value);
    trackSearchResult('sort', result);
  };

  return { value, options: SORT_OPTIONS, handleChange };
};
