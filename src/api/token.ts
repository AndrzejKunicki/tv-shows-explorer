import { readStoredText, removeStoredText, writeStoredText } from '@src/lib/storage';

/** Where the session token is kept between visits (F5, a new tab). */
export const TOKEN_KEY = 'tv-shows-explorer:token';

/**
 * The session token is a detail of talking to the server, so only `src/api/` knows it: `request` sends it,
 * tasks and the store see only the user's email. Kept in memory and copied to the browser storage
 * (`lib/storage`); without storage the session lasts until the page is reloaded.
 */
let token: string | null = readStoredText(TOKEN_KEY);

export const getToken = () => token;

export const saveToken = (nextToken: string) => {
  token = nextToken;
  writeStoredText(TOKEN_KEY, nextToken);
};

export const clearToken = () => {
  token = null;
  removeStoredText(TOKEN_KEY);
};
