import { clearToken, getToken, saveToken, TOKEN_KEY } from './token';

const TOKEN = 'e4fd7855-2560-4897-a0a2-0fd65577e2c9';
const OTHER_TOKEN = '164458fb-9450-4ef3-b42f-332301e7891c';

afterEach(() => {
  clearToken();
  vi.restoreAllMocks();
});

it('keeps the token in memory and in localStorage, and clears both', () => {
  saveToken(TOKEN);

  expect(getToken()).toBe(TOKEN);
  expect(localStorage.getItem(TOKEN_KEY)).toBe(TOKEN);

  clearToken();

  expect(getToken()).toBeNull();
  expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
});

it('still works in memory when localStorage is not available', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('denied');
  });

  saveToken(OTHER_TOKEN);

  expect(getToken()).toBe(OTHER_TOKEN);
});

it('reads the token saved by an earlier visit', async () => {
  localStorage.setItem(TOKEN_KEY, 'saved');
  vi.resetModules();

  const fresh = await import('./token');

  expect(fresh.getToken()).toBe('saved');
});
