import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { userStore } from '@src/store/user/userStore';

/** The error of a task whose request found no live session: the session has been ended, the user is a guest. */
export const SESSION_ENDED = 'session-ended';

/** Makes the user a guest: forgets who they are and their favorites (the server keeps the favorites). */
export const endSession = () => {
  userStore.set({ email: null, status: 'guest', isAdmin: false });
  favoritesStore.set({ items: [], status: 'idle' });
};
