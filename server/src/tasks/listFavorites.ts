import type { Show } from '#src/api/types.ts';
import { favoriteStorage } from '#src/storage/favorite.ts';

/** All favorite shows of the user, the most recently added first. */
export const listFavorites = (email: string): Show[] => {
  const entries = favoriteStorage.list(email).sort((a, b) => b.addedAt - a.addedAt);
  const shows = entries.map((entry) => entry.show);

  return shows;
};
