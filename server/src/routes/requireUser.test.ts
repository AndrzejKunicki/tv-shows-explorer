import { tokenStorage } from '#src/storage/token.ts';
import { request } from '#src/testServer.ts';

const TOKEN = '98603a35-20e2-4912-9f31-d4ea80fe1684';
const OTHER_TOKEN = '9513452b-1ce5-4e24-a2a5-1912b6111d83';

beforeEach(() => {
  tokenStorage.clear();
  tokenStorage.save(TOKEN, 'ann@x.io');
});

it('lets a request with a live session through', async () => {
  const response = await request('/api/auth/me', { headers: { Authorization: `Bearer ${TOKEN}` } });

  expect(response.status).toBe(200);
  expect(response.body).toEqual({ email: 'ann@x.io', isAdmin: false });
});

it.each([
  ['no header', {}],
  ['an unknown token', { Authorization: `Bearer ${OTHER_TOKEN}` }],
  ['another scheme', { Authorization: 'Basic t1' }],
])('answers 401 for %s', async (_name, headers) => {
  const response = await request('/api/auth/me', { headers });

  expect(response.status).toBe(401);
  expect(response.body).toEqual({ error: 'Log in to continue' });
});
