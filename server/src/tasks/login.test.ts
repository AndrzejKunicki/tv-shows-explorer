import { tokenStorage } from '#src/storage/token.ts';
import { login } from './login.ts';

describe('login', () => {
  beforeEach(() => {
    tokenStorage.clear();
  });

  it('starts a session for the email, trimmed and lower-cased', () => {
    const result = login('  Ann@Example.COM ', () => 'token-1');

    expect(result).toEqual({ ok: true, token: 'token-1', email: 'ann@example.com', isAdmin: false });
    expect(tokenStorage.find('token-1')).toBe('ann@example.com');
  });

  it('gives every login its own token', () => {
    const first = login('ann@example.com');
    const second = login('ann@example.com');

    expect(first.ok && second.ok && first.token !== second.token).toBe(true);
  });

  it.each(['', 'ann', 'ann@example', 'ann @example.com'])('rejects %j as an email', (email) => {
    expect(login(email, () => 'token-1')).toEqual({ ok: false, error: 'invalid-email' });
    expect(tokenStorage.find('token-1')).toBeUndefined();
  });
});
