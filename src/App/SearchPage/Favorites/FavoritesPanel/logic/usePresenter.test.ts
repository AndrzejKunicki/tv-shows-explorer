import { favoritesSet } from '@src/store/favorites/favoritesSlice';
import type { FavoritesStatus } from '@src/store/favorites/favoritesSlice';
import { makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet } from '@src/store/user/userSlice';
import type { UserStatus } from '@src/store/user/userSlice';
import { usePresenter } from './usePresenter';

const renderWith = (userStatus: UserStatus, status: FavoritesStatus, items = [makeShow(1, [])]) => {
  const store = createStore();
  store.dispatch(userSet({ email: userStatus === 'authorized' ? 'ann@x.io' : null, status: userStatus }));
  store.dispatch(favoritesSet({ items, status }));

  return renderHookWithStore(usePresenter, store).result.current;
};

describe('FavoritesPanel usePresenter', () => {
  it('returns the favorite shows without a message', () => {
    expect(renderWith('authorized', 'loaded')).toMatchObject({ shows: [makeShow(1, [])], message: null, isGuest: false });
  });

  it('explains how to add favorites when there are none', () => {
    expect(renderWith('authorized', 'loaded', []).message).toBe('No favorites yet. Tap the star on any show to add it.');
  });

  it('shows loading and failure messages', () => {
    expect(renderWith('authorized', 'loading', []).message).toBe('Loading favorites…');
    expect(renderWith('checking', 'idle', []).message).toBe('Loading favorites…');
    expect(renderWith('authorized', 'failed').message).toBe('Could not load favorites. Try again later.');
  });

  it('offers a guest to log in', () => {
    expect(renderWith('guest', 'idle', [])).toMatchObject({ message: 'Log in to keep your favorite shows.', isGuest: true });
  });
});
