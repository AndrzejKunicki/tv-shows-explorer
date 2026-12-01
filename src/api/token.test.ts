import { clearToken, getToken, saveToken, TOKEN_KEY } from './token';

describe('token', () => {
  afterEach(() => {
    clearToken();
    vi.restoreAllMocks();
  });

  it('keeps the token in memory and in localStorage, and clears both', () => {
    saveToken('t1');

    expect(getToken()).toBe('t1');
    expect(localStorage.getItem(TOKEN_KEY)).toBe('t1');

    clearToken();

    expect(getToken()).toBeNull();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
  });

  it('still works in memory when localStorage is not available', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied');
    });

    saveToken('t2');

    expect(getToken()).toBe('t2');
  });

  it('reads the token saved by an earlier visit', async () => {
    localStorage.setItem(TOKEN_KEY, 'saved');
    vi.resetModules();

    const fresh = await import('./token');

    expect(fresh.getToken()).toBe('saved');
  });
});
