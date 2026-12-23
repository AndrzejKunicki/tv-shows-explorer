import { addFavorite } from '@src/api/favoritesApi';
import type { Show } from '@src/api/types';
import { favoritesStore } from '@src/store/favorites/favoritesStore';
import type { TaskResult } from '@src/tasks/types';

/** The show clicked as a guest, and whether it is new in the favorites (false: the user had it already). */
export interface PendingFavorite {
  show: Show;
  wasAdded: boolean;
}

/**
 * Adds the show whose star the user clicked as a guest (`rememberPendingFavorite`), once they have logged in
 * and their favorites are loaded. A guest sees every star empty, so the show may be a favorite already:
 * then nothing is sent. Null when no star was clicked. The show is forgotten either way: a failure is not retried.
 */
export const addPendingFavorite = async (): Promise<TaskResult<PendingFavorite | null>> => {
  const { pendingFavorite, items } = favoritesStore.get();
  if (!pendingFavorite) {
    return { data: null };
  }

  favoritesStore.set({ pendingFavorite: null });
  if (items.some((favorite) => favorite.id === pendingFavorite.id)) {
    return { data: { show: pendingFavorite, wasAdded: false } };
  }

  try {
    const saved = await addFavorite(pendingFavorite.id);
    favoritesStore.set({ items: [saved, ...favoritesStore.get().items] });

    return { data: { show: saved, wasAdded: true } };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
