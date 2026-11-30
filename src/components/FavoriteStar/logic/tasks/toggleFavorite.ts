import { addFavorite, removeFavorite } from '@src/api/favoritesApi';
import type { Show } from '@src/api/types';
import { favoritesStore } from '@src/store/favorites/favoritesStore';

/** `isFavorite` is the state after the call: unchanged when the request failed. */
export type ToggleFavoriteResult = { error: string | null; isFavorite: boolean };

/**
 * Adds the show to the favorites or removes it, on the server. The local copy changes only after the
 * server has confirmed, so a failed request leaves the star as it was. Returns the new state for the toast.
 * `waitBeforeAdding` runs after the server has confirmed an add and before the local list changes,
 * e.g. an animation, so the counter grows only when it ends.
 */
export const toggleFavorite = async (
  show: Show,
  waitBeforeAdding: () => Promise<void> = async () => {},
): Promise<ToggleFavoriteResult> => {
  const hasShow = (id: number) => favoritesStore.get().items.some((favorite) => favorite.id === id);
  const wasFavorite = hasShow(show.id);

  try {
    if (wasFavorite) {
      await removeFavorite(show.id);
      const items = favoritesStore.get().items.filter((favorite) => favorite.id !== show.id);
      favoritesStore.set({ items });
    } else {
      const saved = await addFavorite(show.id);
      await waitBeforeAdding();
      // The same show may have a star in two rows: the other one could have added it while this one waited.
      // The newest favorite comes first, like the server sends them
      const isAddedMeanwhile = hasShow(saved.id);
      if (!isAddedMeanwhile) {
        const items = [saved, ...favoritesStore.get().items];
        favoritesStore.set({ items });
      }
    }

    return { error: null, isFavorite: !wasFavorite };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message, isFavorite: wasFavorite };
  }
};
