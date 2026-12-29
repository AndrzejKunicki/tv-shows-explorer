import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import { CARD_DESIGN_FLAG, type CardDesign, toCardDesign } from '@src/utils/cardDesign';
import { formatRating, getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

export interface PosterCardProps {
  show: Show;
}

/** What the `PosterCard` view gets: ready values. */
export interface PosterCardPresenter {
  design: CardDesign;
  name: string;
  url: string;
  imageUrl: string | null;
  rating: string | null;
  meta: string;
}

export const usePresenter = ({ show }: PosterCardProps): PosterCardPresenter => {
  // The same flag as the result cards: the rows switch together with them
  const design = toCardDesign(useFeatureFlag(CARD_DESIGN_FLAG));
  const { name, url } = show;
  const imageUrl = getPosterUrl(show);
  const rating = formatRating(show);
  const meta = joinMeta([getPremiereYear(show), show.genres[0]]);

  return { design, name, url, imageUrl, rating, meta };
};
