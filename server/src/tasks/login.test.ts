import { tokenStorage } from '#src/storage/token.ts';
import { login } from './login.ts';

const TOKEN = '81725c98-136a-4686-b802-6b64f77f2d95';

beforeEach(() => {
  tokenStorage.clear();
});

it('starts a session for the email, trimmed and lower-cased', () => {
  const result = login('  Ann@Example.COM ', () => TOKEN);

  expect(result).toEqual({ ok: true, token: TOKEN, email: 'ann@example.com', isAdmin: false });
  expect(tokenStorage.find(TOKEN)).toBe('ann@example.com');
});

it('gives every login its own token', () => {
  const first = login('ann@example.com');
  const second = login('ann@example.com');

  expect(first.ok && second.ok && first.token !== second.token).toBe(true);
});

it.each(['', 'ann', 'ann@example', 'ann @example.com'])('rejects %j as an email', (email) => {
  expect(login(email, () => TOKEN)).toEqual({ ok: false, error: 'invalid-email' });
  expect(tokenStorage.find(TOKEN)).toBeUndefined();
});
