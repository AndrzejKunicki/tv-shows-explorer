import { useAppSelector } from '@src/store/hooks';
import { selectPage, selectPageCount } from '@src/store/shows/selectors';
import { goToNextPage } from './tasks/goToNextPage';
import { goToPreviousPage } from './tasks/goToPreviousPage';
import { trackSearchResult } from '@src/tasks/trackSearchResult';

/** What the `Pagination` view gets: the label, which buttons work and their handlers. */
export interface PaginationPresenter {
  isVisible: boolean;
  label: string;
  canGoPrev: boolean;
  canGoNext: boolean;
  handlePrev: () => Promise<void>;
  handleNext: () => Promise<void>;
}

export const usePresenter = (): PaginationPresenter => {
  const page = useAppSelector(selectPage);
  const pageCount = useAppSelector(selectPageCount);

  const isVisible = pageCount > 1;
  const label = `Page ${page} of ${pageCount}`;
  const canGoPrev = page > 1;
  const canGoNext = page < pageCount;
  const handlePrev = async () => {
    const result = await goToPreviousPage();
    trackSearchResult('previous_page', result);
  };
  const handleNext = async () => {
    const result = await goToNextPage();
    trackSearchResult('next_page', result);
  };

  return { isVisible, label, canGoPrev, canGoNext, handlePrev, handleNext };
};
