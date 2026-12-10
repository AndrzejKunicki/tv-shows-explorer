import type { Show } from '@src/api/types';
import { getTextFromHtml } from '@src/lib/html-text';

export interface ShowCardProps {
  show: Show;
}

/** What the `ShowCard` view gets: ready values. */
export interface ShowCardPresenter {
  name: string;
  url: string;
  imageUrl: string | null;
  rating: string | null;
  meta: string;
  genres: string;
  summary: string | null;
}

export const usePresenter = ({ show }: ShowCardProps): ShowCardPresenter => {
  const { name, url } = show;
  const year = show.premiered?.slice(0, 4);
  const rating = show.rating.average ? show.rating.average.toFixed(1) : null;
  const imageUrl = show.image?.medium ?? null;
  const meta = [year, show.language].filter(Boolean).join(' · ');
  const genres = show.genres.join(', ');
  const summary = show.summary ? getTextFromHtml(show.summary) : null;

  return { name, url, imageUrl, rating, meta, genres, summary };
};
