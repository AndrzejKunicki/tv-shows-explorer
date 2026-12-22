import type { Show } from '@src/api/types';
import { getTextFromHtml } from '@src/lib/html-text';
import { selectFeatureFlag } from '@src/store/featureFlags/selectors';
import { useAppSelector } from '@src/store/hooks';
import { formatRating, getPosterUrl, getPremiereYear, joinMeta } from '@src/utils/show';

/** The feature flag that switches the card design (see `server/src/storage/featureFlags.ts`). */
export const CARD_DESIGN_FLAG = 'card-design';

/** `classic`: poster on top, text below; `poster`: the whole card is the poster, the text lies on it. */
export type CardDesign = 'classic' | 'poster';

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
  const designFlag = useAppSelector((state) => selectFeatureFlag(state, CARD_DESIGN_FLAG));
  const design: CardDesign = designFlag === 'poster' ? 'poster' : 'classic';
  const { name, url } = show;
  const rating = formatRating(show);
  const imageUrl = getPosterUrl(show);
  const meta = joinMeta([getPremiereYear(show), show.language]);
  const genres = show.genres.join(', ');
  const summary = show.summary ? getTextFromHtml(show.summary) : null;

  return { design, name, url, imageUrl, rating, meta, genres, summary };
};
