import type { RootState } from '@src/store/store';

export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectFavoriteCount = (state: RootState) => state.favorites.items.length;
export const selectIsFavorite = (state: RootState, id: number) => state.favorites.items.some((show) => show.id === id);
export const selectFavoritesStatus = (state: RootState) => state.favorites.status;
