import { fetchFavorites } from '@src/api/favoritesApi';
import { favoritesStore } from '@src/store/favorites/favoritesStore';

export type LoadFavoritesResult = { error: string | null };

/** Loads the favorites from the server into the store; loading and error are shown by the caller. */
export const loadFavorites = async (): Promise<LoadFavoritesResult> => {
  try {
    const shows = await fetchFavorites();
    favoritesStore.set({ items: shows });

    return { error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
