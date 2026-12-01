import type { Show } from '@src/api/types';

export interface PosterCardProps {
  show: Show;
}

/** What the `PosterCard` view gets: ready values. */
export interface PosterCardPresenter {
  name: string;
  url: string;
  imageUrl: string | null;
  rating: string | null;
  meta: string;
}

export const usePresenter = ({ show }: PosterCardProps): PosterCardPresenter => {
  const { name, url } = show;
  const imageUrl = show.image?.medium ?? null;
  const rating = show.rating.average ? show.rating.average.toFixed(1) : null;
  const year = show.premiered?.slice(0, 4);
  const meta = [year, show.genres[0]].filter(Boolean).join(' · ');

  return { name, url, imageUrl, rating, meta };
};
