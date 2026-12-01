/** Where the session token is kept between visits (F5, a new tab). */
export const TOKEN_KEY = 'tv-shows-explorer:token';

const load = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    // Storage is not available (e.g. private mode): the session lasts until the page is reloaded
    return null;
  }
};

/**
 * The session token is a detail of talking to the server, so only `src/api/` knows it: `request` sends it,
 * tasks and the store see only the user's email. Kept in memory and copied to localStorage.
 */
let token: string | null = load();

export const getToken = () => token;

export const saveToken = (nextToken: string) => {
  token = nextToken;
  try {
    localStorage.setItem(TOKEN_KEY, nextToken);
  } catch {
    // Storage is not available: the session lasts until the page is reloaded
  }
};

export const clearToken = () => {
  token = null;
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage is not available: nothing to remove
  }
};
