import { tokenStorage } from '#src/storage/token.ts';

/** Ends the session. Ending a session that is already gone changes nothing. */
export const logout = (token: string) => {
  tokenStorage.remove(token);
};
