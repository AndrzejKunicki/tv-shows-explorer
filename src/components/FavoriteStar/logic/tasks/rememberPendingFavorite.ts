import type { Show } from '@src/api/types';
import { favoritesStore } from '@src/store/favorites/favoritesStore';

/** Remembers the show whose star a guest clicked, so the login adds it (a later click replaces it). */
export const rememberPendingFavorite = (show: Show) => {
  favoritesStore.set({ pendingFavorite: show });
};
