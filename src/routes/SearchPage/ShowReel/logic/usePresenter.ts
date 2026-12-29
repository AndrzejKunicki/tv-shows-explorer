import { useEffect, useMemo, useState } from 'react';
import { selectTopRated } from '@src/store/discover/selectors';
import { useAppSelector } from '@src/store/hooks';
import { selectStatus } from '@src/store/shows/selectors';
import { loadTopRated } from '@src/tasks/loadTopRated';
import { buildReelRows } from './utils/buildReelRows';

/** A screen of the wall: a poster that stays a black frame until its image loads. */
export interface ReelScreen {
  key: string;
  imageUrl: string;
  isPlaying: boolean;
  isLoaded: boolean;
}

/** What the `ShowReel` view gets: the rows of screens and whether the wall is shown. */
export interface ShowReelPresenter {
  rows: { id: number; posters: ReelScreen[] }[];
  hasRows: boolean;
  isHidden: boolean;
  handleImageLoad: (imageUrl: string) => void;
}

export const usePresenter = (): ShowReelPresenter => {
  const topRated = useAppSelector(selectTopRated);
  // The rows feed animated tracks, so they are rebuilt only when the shows change
  const rows = useMemo(() => buildReelRows(topRated), [topRated]);
  const searchStatus = useAppSelector(selectStatus);
  // Tracked by URL: every poster appears twice in its track and both copies should appear together
  const [loadedUrls, setLoadedUrls] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    loadTopRated();
  }, []);

  const handleImageLoad = (imageUrl: string) => {
    setLoadedUrls((urls) => (urls.has(imageUrl) ? urls : new Set(urls).add(imageUrl)));
  };

  // Until its image loads, a screen stays a black film frame
  const screenRows = rows.map((row) => ({
    id: row.id,
    posters: row.posters.map((poster) => ({ ...poster, isLoaded: loadedUrls.has(poster.imageUrl) })),
  }));
  const hasRows = rows.length > 0;
  // The wall is shown only on the start page and fades out once a search begins
  const isHidden = searchStatus !== 'idle';

  return { rows: screenRows, hasRows, isHidden, handleImageLoad };
};
