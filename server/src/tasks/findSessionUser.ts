import { tokenStorage } from '#src/storage/token.ts';

/** The email of the user the session token belongs to, or undefined without a live session. */
export const findSessionUser = (token: string | null): string | undefined => {
  if (!token) {
    return undefined;
  }

  const email = tokenStorage.find(token);

  return email;
};
