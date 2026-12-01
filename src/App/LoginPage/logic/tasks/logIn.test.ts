import { hasSavedSession, requestLogin, requestLogout } from '@src/api/authApi';
import { userStore } from '@src/store/user/userStore';
import { loadFavorites } from '@src/tasks/loadFavorites';
import { logIn } from './logIn';

vi.mock('@src/api/authApi', () => ({ hasSavedSession: vi.fn(), requestLogin: vi.fn(), requestLogout: vi.fn() }));
vi.mock('@src/store/user/userStore', () => ({ userStore: { set: vi.fn() } }));
vi.mock('@src/tasks/loadFavorites', () => ({ loadFavorites: vi.fn() }));

describe('logIn', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(hasSavedSession).mockReturnValue(false);
  });

  it('logs the user in with the email the server returned and loads their favorites', async () => {
    vi.mocked(requestLogin).mockResolvedValue({ email: 'ann@x.io' });
    vi.mocked(loadFavorites).mockResolvedValue({ error: 'offline' });

    const result = await logIn('Ann@x.io');

    expect(result).toEqual({});
    expect(requestLogin).toHaveBeenCalledWith('Ann@x.io');
    expect(userStore.set).toHaveBeenCalledWith({ email: 'ann@x.io', status: 'authorized' });
    expect(loadFavorites).toHaveBeenCalledTimes(1);
  });

  it('returns the error of a rejected email and stays a guest', async () => {
    vi.mocked(requestLogin).mockRejectedValue(new Error('Enter a valid email'));

    const result = await logIn('ann');

    expect(result).toEqual({ error: 'Enter a valid email' });
    expect(userStore.set).not.toHaveBeenCalled();
    expect(loadFavorites).not.toHaveBeenCalled();
  });

  it('ends the previous session first when someone is logged in already', async () => {
    vi.mocked(hasSavedSession).mockReturnValue(true);
    vi.mocked(requestLogout).mockRejectedValue(new Error('offline'));
    vi.mocked(requestLogin).mockResolvedValue({ email: 'ann@x.io' });

    const result = await logIn('ann@x.io');

    expect(result).toEqual({});
    expect(requestLogout).toHaveBeenCalledTimes(1);
    expect(vi.mocked(requestLogout).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(requestLogin).mock.invocationCallOrder[0],
    );
  });
});
