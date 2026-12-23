import { requestLogin } from '@src/api/authApi';
import { userStore } from '@src/store/user/userStore';
import { loadFavorites } from '@src/tasks/loadFavorites';
import type { TaskResult } from '@src/tasks/types';

/**
 * Logs the user in by email (no password) and loads their favorites, kept on the server for this email.
 * A failed favorites load does not undo the login: the favorites panel shows it.
 * Logging in as someone else ends the previous session on the server (`src/api/` does it after the login).
 */
export const logIn = async (email: string): Promise<TaskResult> => {
  try {
    const user = await requestLogin(email);
    userStore.set({ email: user.email, status: 'authorized', isAdmin: user.isAdmin });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }

  await loadFavorites();

  return {};
};
