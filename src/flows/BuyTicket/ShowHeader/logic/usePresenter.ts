import type { Show } from '@src/api/types';
import { getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

export interface ShowHeaderProps {
  show: Show;
}

/** What the `ShowHeader` view gets: ready values. */
export interface ShowHeaderPresenter {
  name: string;
  imageUrl: string | null;
  meta: string;
}

export const usePresenter = ({ show }: ShowHeaderProps): ShowHeaderPresenter => {
  const { name } = show;
  const imageUrl = getPosterUrl(show);
  const meta = joinMeta([getPremiereYear(show), show.genres.join(', ')]);

  return { name, imageUrl, meta };
};
