import type { Show } from '@src/api/types';
import { getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

export interface FavoriteItemProps {
  show: Show;
}

/** What the `FavoriteItem` view gets: ready values. */
export interface FavoriteItemPresenter {
  name: string;
  url: string;
  imageUrl: string | null;
  meta: string;
}

export const usePresenter = ({ show }: FavoriteItemProps): FavoriteItemPresenter => {
  const { name, url } = show;
  const imageUrl = getPosterUrl(show);
  const meta = joinMeta([getPremiereYear(show), show.genres.slice(0, 2).join(', ')]);

  return { name, url, imageUrl, meta };
};
