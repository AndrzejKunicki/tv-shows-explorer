import { flushAnalytics } from './analyticsApi';
import { fetchCurrentUser, hasSavedSession, requestLogin, requestLogout } from './authApi';
import { request } from './request';
import { clearToken, getToken, saveToken } from './token';

vi.mock('./request', () => ({ request: vi.fn() }));
vi.mock('./analyticsApi', () => ({ flushAnalytics: vi.fn().mockResolvedValue(undefined) }));
const requestMock = vi.mocked(request);

describe('auth api', () => {
  beforeEach(() => {
    requestMock.mockReset();
    clearToken();
  });

  it('requestLogin keeps the token and returns only the email and whether it is an admin', async () => {
    requestMock.mockResolvedValue({ token: 't1', email: 'ann@x.io', isAdmin: false });

    const user = await requestLogin('Ann@x.io');

    expect(requestMock).toHaveBeenCalledWith('/api/auth/login', { method: 'POST', body: { email: 'Ann@x.io' } });
    expect(user).toEqual({ email: 'ann@x.io', isAdmin: false });
    expect(getToken()).toBe('t1');
    expect(hasSavedSession()).toBe(true);
  });

  it('requestLogin ends the previous session only after a successful login', async () => {
    saveToken('old');
    requestMock.mockRejectedValueOnce(new Error('Enter a valid email'));

    await expect(requestLogin('ann')).rejects.toThrow('Enter a valid email');
    expect(getToken()).toBe('old');
    expect(requestMock).toHaveBeenCalledTimes(1);

    requestMock.mockResolvedValueOnce({ token: 'new', email: 'ann@x.io' }).mockRejectedValueOnce(new Error('offline'));

    await requestLogin('ann@x.io');

    expect(getToken()).toBe('new');
    expect(requestMock).toHaveBeenLastCalledWith('/api/auth/logout', { method: 'POST', token: 'old' });
  });

  it('fetchCurrentUser asks the server whose session it is', async () => {
    requestMock.mockResolvedValue({ email: 'ann@x.io' });

    expect(await fetchCurrentUser()).toEqual({ email: 'ann@x.io' });
    expect(requestMock).toHaveBeenCalledWith('/api/auth/me');
  });

  it('requestLogout forgets the token even when the server cannot be reached', async () => {
    saveToken('t1');
    requestMock.mockRejectedValue(new Error('offline'));

    await expect(requestLogout()).rejects.toThrow('offline');
    expect(requestMock).toHaveBeenCalledWith('/api/auth/logout', { method: 'POST' });
    expect(hasSavedSession()).toBe(false);
  });

  it('sends the queued analytics before the server forgets the session', async () => {
    saveToken('t1');
    const order: string[] = [];
    vi.mocked(flushAnalytics).mockImplementationOnce(async () => {
      order.push('flush');
    });
    requestMock.mockImplementationOnce(async () => {
      order.push('logout');
    });

    await requestLogout();

    expect(order).toEqual(['flush', 'logout']);
  });
});
