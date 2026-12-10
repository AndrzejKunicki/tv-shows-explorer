/** The user's "reduce motion" setting as the browser reports it; null where `matchMedia` is missing (e.g. jsdom). */
export const getReducedMotionQuery = (): MediaQueryList | null => {
  const query = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;

  return query;
};
