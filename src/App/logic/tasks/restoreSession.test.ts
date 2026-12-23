import { fetchCurrentUser, hasSavedSession } from '@src/api/authApi';
import { userStore } from '@src/store/user/userStore';
import { endSession } from '@src/tasks/endSession';
import { loadFavorites } from '@src/tasks/loadFavorites';
import { restoreSession } from './restoreSession';

vi.mock('@src/api/authApi', () => ({ fetchCurrentUser: vi.fn(), hasSavedSession: vi.fn() }));
vi.mock('@src/store/user/userStore', () => ({ userStore: { set: vi.fn() } }));
vi.mock('@src/tasks/endSession', () => ({ endSession: vi.fn() }));
vi.mock('@src/tasks/loadFavorites', () => ({ loadFavorites: vi.fn().mockResolvedValue({}) }));

describe('restoreSession', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(hasSavedSession).mockReturnValue(true);
  });

  it('a guest without a saved session stays a guest, without asking the server', async () => {
    vi.mocked(hasSavedSession).mockReturnValue(false);

    const result = await restoreSession();

    expect(result).toEqual({});
    expect(endSession).toHaveBeenCalledTimes(1);
    expect(fetchCurrentUser).not.toHaveBeenCalled();
  });

  it('restores a live session and loads the favorites', async () => {
    vi.mocked(fetchCurrentUser).mockResolvedValue({ email: 'ann@x.io', isAdmin: true });

    const result = await restoreSession();

    expect(result).toEqual({});
    expect(userStore.set).toHaveBeenCalledWith({ email: 'ann@x.io', status: 'authorized', isAdmin: true });
    expect(loadFavorites).toHaveBeenCalledTimes(1);
  });

  it('makes the user a guest when the session is gone or the server cannot be reached', async () => {
    vi.mocked(fetchCurrentUser).mockRejectedValue(new Error('Log in to continue'));

    const result = await restoreSession();

    expect(result).toEqual({ error: 'Log in to continue' });
    expect(endSession).toHaveBeenCalledTimes(1);
    expect(loadFavorites).not.toHaveBeenCalled();
  });
});
