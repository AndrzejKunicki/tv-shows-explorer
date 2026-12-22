import type { Show } from '@src/api/types';
import { formatRating, getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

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
  const imageUrl = getPosterUrl(show);
  const rating = formatRating(show);
  const meta = joinMeta([getPremiereYear(show), show.genres[0]]);

  return { name, url, imageUrl, rating, meta };
};
