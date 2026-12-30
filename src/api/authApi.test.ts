import { flushAnalytics } from './analyticsApi';
import { fetchCurrentUser, hasSavedSession, requestLogin, requestLogout } from './authApi';
import { request } from './request';
import { clearToken, getToken, saveToken } from './token';

const TOKEN = '31cc65bd-0f78-4961-bccf-685cc0e2ba68';
const OLD_TOKEN = 'cdb8ceee-7c75-4270-a3d6-3adff06bd141';
const NEW_TOKEN = '0363784d-7c34-47a6-b5b0-cc6d7c8fa218';

vi.mock('./request', () => ({ request: vi.fn() }));
vi.mock('./analyticsApi', () => ({ flushAnalytics: vi.fn().mockResolvedValue(undefined) }));
const requestMock = vi.mocked(request);

beforeEach(() => {
  requestMock.mockReset();
  clearToken();
});

it('requestLogin keeps the token and returns only the email and whether it is an admin', async () => {
  requestMock.mockResolvedValue({ token: TOKEN, email: 'ann@x.io', isAdmin: false });

  const user = await requestLogin('Ann@x.io');

  expect(requestMock).toHaveBeenCalledWith('/api/auth/login', { method: 'POST', body: { email: 'Ann@x.io' } });
  expect(user).toEqual({ email: 'ann@x.io', isAdmin: false });
  expect(getToken()).toBe(TOKEN);
  expect(hasSavedSession()).toBe(true);
});

it('requestLogin ends the previous session only after a successful login', async () => {
  saveToken(OLD_TOKEN);
  requestMock.mockRejectedValueOnce(new Error('Enter a valid email'));

  await expect(requestLogin('ann')).rejects.toThrow('Enter a valid email');
  expect(getToken()).toBe(OLD_TOKEN);
  expect(requestMock).toHaveBeenCalledTimes(1);

  requestMock.mockResolvedValueOnce({ token: NEW_TOKEN, email: 'ann@x.io' }).mockRejectedValueOnce(new Error('offline'));

  await requestLogin('ann@x.io');

  expect(getToken()).toBe(NEW_TOKEN);
  expect(requestMock).toHaveBeenLastCalledWith('/api/auth/logout', { method: 'POST', token: OLD_TOKEN });
});

it('fetchCurrentUser asks the server whose session it is', async () => {
  requestMock.mockResolvedValue({ email: 'ann@x.io' });

  expect(await fetchCurrentUser()).toEqual({ email: 'ann@x.io' });
  expect(requestMock).toHaveBeenCalledWith('/api/auth/me');
});

it('requestLogout forgets the token even when the server cannot be reached', async () => {
  saveToken(TOKEN);
  requestMock.mockRejectedValue(new Error('offline'));

  await expect(requestLogout()).rejects.toThrow('offline');
  expect(requestMock).toHaveBeenCalledWith('/api/auth/logout', { method: 'POST' });
  expect(hasSavedSession()).toBe(false);
});

it('sends the queued analytics before the server forgets the session', async () => {
  saveToken(TOKEN);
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
