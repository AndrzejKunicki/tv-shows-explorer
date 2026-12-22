import type { Show } from '@src/api/types';

/** The year the show premiered, e.g. "2008"; undefined when it is not known. */
export const getPremiereYear = (show: Show) => show.premiered?.slice(0, 4);

/** The rating with one decimal, e.g. "8.4"; null for a show without a rating. */
export const formatRating = (show: Show) => {
  const average = show.rating.average;
  const rating = average ? average.toFixed(1) : null;

  return rating;
};

/** The medium poster of the show; null for a show without an image. */
export const getPosterUrl = (show: Show) => show.image?.medium ?? null;

/** Short facts joined by " · ", empty ones skipped: "2008 · English". */
export const joinMeta = (parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ');
