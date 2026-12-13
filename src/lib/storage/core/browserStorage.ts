/**
 * The browser's localStorage, or null where the page may not use it: reading `window.localStorage` itself
 * throws when the user blocks site data, and some private modes have no storage at all.
 */
export const getBrowserStorage = (): Storage | null => {
  try {
    const storage = window.localStorage ?? null;

    return storage;
  } catch {
    return null;
  }
};
