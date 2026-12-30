import { login } from '#src/tasks/login.ts';
import { logout } from '#src/tasks/logout.ts';
import { request } from '#src/testServer.ts';

const TOKEN = '5f25a7af-17f1-47dc-b7ae-512b83df0568';

vi.mock('#src/tasks/login.ts', () => ({ login: vi.fn() }));
vi.mock('#src/tasks/logout.ts', () => ({ logout: vi.fn() }));

const post = (path: string, body?: unknown, headers: Record<string, string> = {}) =>
  request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

beforeEach(() => {
  vi.clearAllMocks();
});

it('POST /api/auth/login starts a session and answers the token, the email and whether it is an admin', async () => {
  vi.mocked(login).mockReturnValue({ ok: true, token: TOKEN, email: 'ann@x.io', isAdmin: true });

  const response = await post('/api/auth/login', { email: 'Ann@x.io' });

  expect(response.status).toBe(200);
  expect(response.body).toEqual({ token: TOKEN, email: 'ann@x.io', isAdmin: true });
  expect(login).toHaveBeenCalledWith('Ann@x.io');
});

it('POST /api/auth/login answers 400 for an invalid or missing email', async () => {
  vi.mocked(login).mockReturnValue({ ok: false, error: 'invalid-email' });

  const invalid = await post('/api/auth/login', { email: 'ann' });
  const missing = await post('/api/auth/login', {});

  expect(invalid.status).toBe(400);
  expect(invalid.body).toEqual({ error: 'Enter a valid email' });
  expect(missing.status).toBe(400);
  expect(login).toHaveBeenCalledTimes(1);
});

it('POST /api/auth/logout ends the session of the token, and works without one', async () => {
  const withToken = await post('/api/auth/logout', undefined, { Authorization: `Bearer ${TOKEN}` });
  const without = await post('/api/auth/logout');

  expect(withToken.status).toBe(204);
  expect(without.status).toBe(204);
  expect(logout).toHaveBeenCalledTimes(1);
  expect(logout).toHaveBeenCalledWith(TOKEN);
});
