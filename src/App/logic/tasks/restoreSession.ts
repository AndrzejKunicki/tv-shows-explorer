import { fetchCurrentUser, hasSavedSession } from '@src/api/authApi';
import { userStore } from '@src/store/user/userStore';
import { endSession } from '@src/tasks/endSession';
import { loadFavorites } from '@src/tasks/loadFavorites';
import type { TaskResult } from '@src/tasks/types';

/**
 * Finds out who uses the app: whether they logged in on an earlier visit and the session is still alive.
 * If it is, their favorites are loaded right away (the stars and the counter need them).
 */
export const restoreSession = async (): Promise<TaskResult> => {
  if (!hasSavedSession()) {
    endSession();

    return {};
  }

  try {
    const user = await fetchCurrentUser();
    userStore.set({ email: user.email, status: 'authorized', isAdmin: user.isAdmin });
  } catch (error) {
    // 401: the server forgot the session (e.g. it restarted) and the token is already dropped.
    // No connection: a guest for now; the token stays and the next start tries again
    endSession();
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }

  const result = await loadFavorites();

  return result;
};
