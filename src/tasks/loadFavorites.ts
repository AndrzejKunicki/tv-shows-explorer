import { fetchFavorites } from '@src/api/favoritesApi';
import { isUnauthorized } from '@src/api/request';
import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { endSession, SESSION_ENDED } from './endSession';
import type { TaskResult } from './types';

/** Loads the logged-in user's favorites from the server into the store. */
export const loadFavorites = async (): Promise<TaskResult> => {
  favoritesStore.set({ status: 'loading' });

  try {
    const shows = await fetchFavorites();
    favoritesStore.set({ items: shows, status: 'loaded' });

    return {};
  } catch (error) {
    if (isUnauthorized(error)) {
      endSession();

      return { error: SESSION_ENDED };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';
    favoritesStore.set({ status: 'failed' });

    return { error: message };
  }
};
