import { useEffect } from 'react';
import { useAppSelector } from '@src/store/hooks';
import { selectError, selectItems, selectQuery, selectStatus } from '@src/store/shows/selectors';
import { trackEvent } from '@src/tasks/trackEvent';
import { getSearchMessage } from './utils/getSearchMessage';

/** What the `SearchPage` view gets: which parts of the page to show and the status message. */
export interface SearchPagePresenter {
  message: string | null;
  isError: boolean;
  hasResults: boolean;
  showDiscover: boolean;
}

export const usePresenter = (): SearchPagePresenter => {
  useEffect(() => {
    trackEvent('page_viewed', { page: 'search' });
  }, []);

  const status = useAppSelector(selectStatus);
  const query = useAppSelector(selectQuery);
  const error = useAppSelector(selectError);
  const items = useAppSelector(selectItems);

  const message = getSearchMessage(status, query, items.length, error);
  const isError = status === 'failed';
  const hasResults = status === 'succeeded' && items.length > 0;
  // Discovery rows help on the start page and when a search finds nothing
  const showDiscover = status === 'idle' || (status === 'succeeded' && items.length === 0);

  return { message, isError, hasResults, showDiscover };
};
