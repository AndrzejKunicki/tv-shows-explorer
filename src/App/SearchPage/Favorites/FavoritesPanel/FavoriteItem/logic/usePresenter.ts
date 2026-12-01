import type { Show } from '@src/api/types';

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
  const imageUrl = show.image?.medium ?? null;
  const year = show.premiered?.slice(0, 4);
  const meta = [year, show.genres.slice(0, 2).join(', ')].filter(Boolean).join(' · ');

  return { name, url, imageUrl, meta };
};
