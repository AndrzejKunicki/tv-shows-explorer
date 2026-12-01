import { useEffect, useState } from 'react';
import type { Show } from '@src/api/types';
import { selectAiringToday, selectTopRated } from '@src/store/discover/selectors';
import { useAppSelector } from '@src/store/hooks';
import { loadAiringToday } from '@src/tasks/loadAiringToday';
import { loadTopRated } from '@src/tasks/loadTopRated';
import { loadHiddenGems } from './tasks/loadHiddenGems';

/** How many shows fit into a discovery row (the server decides which shows and in what order). */
export const DISCOVER_ROW_SIZE = 20;

/** What the `Discover` view gets: the rows to show, each already with its shows. */
export interface DiscoverPresenter {
  rows: { id: string; title: string; subtitle: string; shows: Show[] }[];
  hasRows: boolean;
}

export const usePresenter = (): DiscoverPresenter => {
  const airingToday = useAppSelector(selectAiringToday);
  const topRated = useAppSelector(selectTopRated);
  // An exception to "rows come from the store": only this component shows the hidden gems, so the task
  // hands them straight over and the store does not keep them (the other rows are shared with other components)
  const [hiddenGems, setHiddenGems] = useState<Show[]>([]);

  useEffect(() => {
    let isCurrent = true;

    loadAiringToday();
    loadTopRated();
    loadHiddenGems().then(({ error, data }) => {
      if (isCurrent && error === undefined) {
        setHiddenGems(data);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  const fanFavorites = topRated.slice(0, DISCOVER_ROW_SIZE);

  // A row without data (still loading or failed) is not shown
  const rows = [
    { id: 'airing-today', title: 'Airing today', subtitle: 'New episodes on US TV today', shows: airingToday },
    {
      id: 'fan-favorites',
      title: 'Fan favorites',
      subtitle: 'The highest rated shows on TVmaze',
      shows: fanFavorites,
    },
    {
      id: 'hidden-gems',
      title: 'Hidden gems',
      subtitle: 'Rated 7.8+ by viewers, yet flying under the radar',
      shows: hiddenGems,
    },
  ].filter((row) => row.shows.length > 0);
  const hasRows = rows.length > 0;

  return { rows, hasRows };
};
