import { readStoredText, writeStoredText } from '@src/lib/storage';

/** Where the visitor id is kept between visits. */
export const VISITOR_KEY = 'tv-shows-explorer:visitor';

const createVisitorId = () =>
  typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * A random id of this browser, kept between visits: analytics tells guests apart (and devices of one user)
 * by it. It names nobody; who the user is, the server knows from the session.
 */
export const getVisitorId = () => {
  const saved = readStoredText(VISITOR_KEY);
  if (saved) {
    return saved;
  }

  const visitorId = createVisitorId();
  writeStoredText(VISITOR_KEY, visitorId);

  return visitorId;
};
