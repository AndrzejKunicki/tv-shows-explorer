import { tokenStorage } from '#src/storage/token.ts';
import { request } from '#src/testServer.ts';

describe('requireUser (through GET /api/auth/me)', () => {
  beforeEach(() => {
    tokenStorage.clear();
    tokenStorage.save('t1', 'ann@x.io');
  });

  it('lets a request with a live session through', async () => {
    const response = await request('/api/auth/me', { headers: { Authorization: 'Bearer t1' } });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ email: 'ann@x.io', isAdmin: false });
  });

  it.each([
    ['no header', {}],
    ['an unknown token', { Authorization: 'Bearer t2' }],
    ['another scheme', { Authorization: 'Basic t1' }],
  ])('answers 401 for %s', async (_name, headers) => {
    const response = await request('/api/auth/me', { headers });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'Log in to continue' });
  });
});
