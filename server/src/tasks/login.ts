import { randomUUID } from 'node:crypto';
import { tokenStorage } from '#src/storage/token.ts';
import { isAdminEmail } from '#src/tasks/isAdminEmail.ts';

export type LoginResult =
  | { ok: true; token: string; email: string; isAdmin: boolean }
  | { ok: false; error: 'invalid-email' };

/** Something@something.something: enough to catch typos, the address is not checked any further. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Logs the user in by email alone (no password, as the task says) and starts a session.
 * The email is trimmed and lower-cased, so `A@x.io` and `a@x.io` are the same user with the same favorites.
 */
export const login = (rawEmail: string, createToken: () => string = randomUUID): LoginResult => {
  const email = rawEmail.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'invalid-email' };
  }

  const token = createToken();
  tokenStorage.save(token, email);

  const isAdmin = isAdminEmail(email);

  return { ok: true, token, email, isAdmin };
};
