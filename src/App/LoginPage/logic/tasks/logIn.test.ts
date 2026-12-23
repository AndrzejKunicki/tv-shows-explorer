import { requestLogin } from '@src/api/authApi';
import { userStore } from '@src/store/user/userStore';
import { loadFavorites } from '@src/tasks/loadFavorites';
import { logIn } from './logIn';

vi.mock('@src/api/authApi', () => ({ requestLogin: vi.fn() }));
vi.mock('@src/store/user/userStore', () => ({ userStore: { set: vi.fn() } }));
vi.mock('@src/tasks/loadFavorites', () => ({ loadFavorites: vi.fn() }));

describe('logIn', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('logs the user in with the email the server returned and loads their favorites', async () => {
    vi.mocked(requestLogin).mockResolvedValue({ email: 'ann@x.io', isAdmin: true });
    vi.mocked(loadFavorites).mockResolvedValue({ error: 'offline' });

    const result = await logIn('Ann@x.io');

    expect(result).toEqual({});
    expect(requestLogin).toHaveBeenCalledWith('Ann@x.io');
    expect(userStore.set).toHaveBeenCalledWith({ email: 'ann@x.io', status: 'authorized', isAdmin: true });
    expect(loadFavorites).toHaveBeenCalledTimes(1);
  });

  it('returns the error of a rejected email and stays a guest', async () => {
    vi.mocked(requestLogin).mockRejectedValue(new Error('Enter a valid email'));

    const result = await logIn('ann');

    expect(result).toEqual({ error: 'Enter a valid email' });
    expect(userStore.set).not.toHaveBeenCalled();
    expect(loadFavorites).not.toHaveBeenCalled();
  });
});
