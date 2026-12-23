import { flushAnalytics } from './analyticsApi';
import { request } from './request';
import { clearToken, getToken, saveToken } from './token';

/** Who is logged in. The token is not part of it: it stays inside `src/api/`. */
export interface CurrentUser {
  email: string;
  /** An admin sees the way to the analytics (reading them still needs the admin key). */
  isAdmin: boolean;
}

/** Ends a session on the server; a failure only means the server forgets it on restart. */
const endServerSession = async (token: string) => {
  // The session's events must reach the server while it still knows whose they are
  await flushAnalytics();
  try {
    await request<void>('/api/auth/logout', { method: 'POST', token });
  } catch {
    // Nothing the user needs to know
  }
};

/**
 * Logs in by email; keeps the token here and returns only the email (as the server wrote it).
 * Switching users ends the previous session on the server, but only after the login succeeded:
 * a mistyped email must not log the current user out.
 */
export const requestLogin = async (email: string): Promise<CurrentUser> => {
  const previousToken = getToken();
  const response = await request<CurrentUser & { token: string }>('/api/auth/login', { method: 'POST', body: { email } });
  saveToken(response.token);
  if (previousToken && previousToken !== response.token) {
    await endServerSession(previousToken);
  }
  const user = { email: response.email, isAdmin: response.isAdmin };

  return user;
};

/** Whose session the saved token is; throws a 401 `ApiError` without a live session. */
export const fetchCurrentUser = () => request<CurrentUser>('/api/auth/me');

/** Ends the session on the server; the token is forgotten here even when the server cannot be reached. */
export const requestLogout = async () => {
  await flushAnalytics();
  try {
    await request<void>('/api/auth/logout', { method: 'POST' });
  } finally {
    clearToken();
  }
};

/** Whether a session was saved by an earlier visit: a guest need not ask the server who they are. */
export const hasSavedSession = () => getToken() !== null;
