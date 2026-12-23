import { useEffect } from 'react';
import { selectAiringToday } from '@src/store/discover/selectors';
import { useAppSelector } from '@src/store/hooks';
import { selectStatus } from '@src/store/shows/selectors';
import { loadAiringToday } from '@src/tasks/loadAiringToday';
import { pickSuggestion } from './tasks/pickSuggestion';
import { trackSearchResult } from '@src/tasks/trackSearchResult';

/** How many one-click searches "Popular on TV today" offers. */
export const POPULAR_TODAY_COUNT = 5;

/** What the `PopularToday` view gets: the names to offer as one-click searches. */
export interface PopularTodayPresenter {
  names: string[];
  isVisible: boolean;
  handleSelect: (name: string) => Promise<void>;
}

export const usePresenter = (): PopularTodayPresenter => {
  const airingToday = useAppSelector(selectAiringToday);
  const status = useAppSelector(selectStatus);

  useEffect(() => {
    loadAiringToday();
  }, []);

  // One click fills the search field and starts the search
  const handleSelect = async (name: string) => {
    const result = await pickSuggestion(name);
    trackSearchResult('suggestion', result);
  };
  // The most popular shows come first (the server orders them)
  const names = airingToday.slice(0, POPULAR_TODAY_COUNT).map((show) => show.name);
  const isVisible = status === 'idle' && names.length > 0;

  return { names, isVisible, handleSelect };
};
