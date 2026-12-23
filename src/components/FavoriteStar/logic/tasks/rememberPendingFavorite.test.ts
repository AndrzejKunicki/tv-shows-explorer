import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { makeShow } from '@src/store/shows/testShows';
import { rememberPendingFavorite } from './rememberPendingFavorite';

vi.mock('@src/store/favorites/favoritesStore', () => ({ favoritesStore: { get: vi.fn(), set: vi.fn() } }));

describe('rememberPendingFavorite', () => {
  it('keeps the show for the login', () => {
    const show = makeShow(7, []);

    rememberPendingFavorite(show);

    expect(favoritesStore.set).toHaveBeenCalledWith({ pendingFavorite: show });
  });
});
