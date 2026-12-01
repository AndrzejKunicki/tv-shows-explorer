import { tokenStorage } from './token.ts';

describe('tokenStorage', () => {
  beforeEach(() => {
    tokenStorage.clear();
  });

  it('saves, finds and removes a session', () => {
    tokenStorage.save('t1', 'a@x.io');

    expect(tokenStorage.find('t1')).toBe('a@x.io');

    tokenStorage.remove('t1');

    expect(tokenStorage.find('t1')).toBeUndefined();
  });

  it('clears all sessions', () => {
    tokenStorage.save('t1', 'a@x.io');
    tokenStorage.save('t2', 'b@x.io');

    tokenStorage.clear();

    expect(tokenStorage.find('t2')).toBeUndefined();
  });
});
