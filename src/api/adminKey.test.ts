import { clearAdminKey, getAdminKey, hasAdminKey, saveAdminKey } from './adminKey';

describe('adminKey', () => {
  it('keeps the key in memory only, and forgets it', () => {
    saveAdminKey('secret');

    expect(hasAdminKey()).toBe(true);
    expect(getAdminKey()).toBe('secret');
    expect(localStorage.length).toBe(0);

    clearAdminKey();

    expect(hasAdminKey()).toBe(false);
    expect(getAdminKey()).toBeNull();
  });
});
