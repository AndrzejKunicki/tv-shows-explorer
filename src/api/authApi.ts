import { request } from './request';
import { clearToken, getToken, saveToken } from './token';

/** Who is logged in. The token is not part of it: it stays inside `src/api/`. */
export interface CurrentUser {
  email: string;
}

/** Logs in by email; keeps the token here and returns only the email (as the server wrote it). */
export const requestLogin = async (email: string): Promise<CurrentUser> => {
  const response = await request<CurrentUser & { token: string }>('/api/auth/login', { method: 'POST', body: { email } });
  saveToken(response.token);
  const user = { email: response.email };

  return user;
};

/** Whose session the saved token is; throws a 401 `ApiError` without a live session. */
export const fetchCurrentUser = () => request<CurrentUser>('/api/auth/me');

/** Ends the session on the server; the token is forgotten here even when the server cannot be reached. */
export const requestLogout = async () => {
  try {
    await request<void>('/api/auth/logout', { method: 'POST' });
  } finally {
    clearToken();
  }
};

/** Whether a session was saved by an earlier visit: a guest need not ask the server who they are. */
export const hasSavedSession = () => getToken() !== null;
