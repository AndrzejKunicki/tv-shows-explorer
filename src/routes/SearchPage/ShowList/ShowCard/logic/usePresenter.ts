import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import { getTextFromHtml } from '@src/lib/html-text';
import { CARD_DESIGN_FLAG, type CardDesign, toCardDesign } from '@src/utils/cardDesign';
import { formatRating, getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

export interface ShowCardProps {
  show: Show;
}

/** What the `ShowCard` view gets: ready values. */
export interface ShowCardPresenter {
  design: CardDesign;
  name: string;
  url: string;
  imageUrl: string | null;
  rating: string | null;
  meta: string;
  genres: string;
  summary: string | null;
}

export const usePresenter = ({ show }: ShowCardProps): ShowCardPresenter => {
  // Until the flags arrive (or for a value this client does not know yet) the card stays classic
  const design = toCardDesign(useFeatureFlag(CARD_DESIGN_FLAG));
  const { name, url } = show;
  const rating = formatRating(show);
  const imageUrl = getPosterUrl(show);
  const meta = joinMeta([getPremiereYear(show), show.language]);
  const genres = show.genres.join(', ');
  const summary = show.summary ? getTextFromHtml(show.summary) : null;

  return { design, name, url, imageUrl, rating, meta, genres, summary };
};
