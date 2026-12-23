import { addFavorite } from '@src/api/favoritesApi';
import type { Show } from '@src/api/types';
import { favoritesStore } from '@src/store/favorites/favoritesStore';
import type { TaskResult } from '@src/tasks/types';

/**
 * Adds the show whose star the user clicked as a guest (`rememberPendingFavorite`), once they have logged in.
 * Returns the show, or null when there was none. The show is forgotten either way: a failure is not retried.
 */
export const addPendingFavorite = async (): Promise<TaskResult<Show | null>> => {
  const { pendingFavorite } = favoritesStore.get();
  if (!pendingFavorite) {
    return { data: null };
  }

  favoritesStore.set({ pendingFavorite: null });

  try {
    const saved = await addFavorite(pendingFavorite.id);
    // The user may have had it in the favorites already: adding again changes nothing on the server
    const items = favoritesStore.get().items.filter((favorite) => favorite.id !== saved.id);
    favoritesStore.set({ items: [saved, ...items] });

    return { data: saved };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
