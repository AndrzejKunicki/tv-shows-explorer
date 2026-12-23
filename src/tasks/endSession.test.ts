import { favoritesStore } from '@src/store/favorites/favoritesStore';
import { userStore } from '@src/store/user/userStore';
import { endSession } from './endSession';

vi.mock('@src/store/user/userStore', () => ({ userStore: { set: vi.fn() } }));
vi.mock('@src/store/favorites/favoritesStore', () => ({ favoritesStore: { set: vi.fn() } }));

describe('endSession', () => {
  it('makes the user a guest without favorites', () => {
    endSession();

    expect(userStore.set).toHaveBeenCalledWith({ email: null, status: 'guest', isAdmin: false });
    expect(favoritesStore.set).toHaveBeenCalledWith({ items: [], status: 'idle' });
  });
});
