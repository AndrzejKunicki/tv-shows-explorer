import type { Show } from '#src/api/types.ts';

interface FavoriteEntry {
  show: Show;
  /** When the show was added (ms since epoch), for "newest first". */
  addedAt: number;
}

/** Favorite shows in server memory: a list per user (keyed by email), each keyed by show id. */
const favorite: Record<string, Record<number, FavoriteEntry>> = {};

/** Favorites as a small database: named reads and writes, no rules (see the favorites tasks). */
export const favoriteStorage = {
  list: (email: string): FavoriteEntry[] => Object.values(favorite[email] ?? {}),
  find: (email: string, id: number): FavoriteEntry | undefined => favorite[email]?.[id],
  save: (email: string, show: Show, addedAt: number) => {
    favorite[email] = { ...favorite[email], [show.id]: { show, addedAt } };
  },
  remove: (email: string, id: number) => {
    delete favorite[email]?.[id];
  },
  clear: () => {
    for (const email of Object.keys(favorite)) {
      delete favorite[email];
    }
  },
};
