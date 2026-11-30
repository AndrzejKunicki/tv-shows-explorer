import { createFacade } from '@src/store/createFacade';
import { favoritesSet } from './favoritesSlice';

/** Favorites for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const favoritesStore = createFacade((state) => state.favorites, favoritesSet);
