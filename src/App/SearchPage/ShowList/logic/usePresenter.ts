import { useAppSelector } from '@src/store/hooks';
import { selectItems } from '@src/store/shows/selectors';
import type { Show } from '@src/api/types';

/** What the `ShowList` view gets: the shows of the results page, each passed on to its card. */
export interface ShowListPresenter {
  shows: Show[];
}

export const usePresenter = (): ShowListPresenter => {
  const shows = useAppSelector(selectItems);

  return { shows };
};
