import { favoriteStorage } from '#src/storage/favorite.ts';

/** Removes the show from the user's favorites. Removing a show that is not there changes nothing. */
export const removeFavorite = (email: string, id: number) => {
  favoriteStorage.remove(email, id);
};
