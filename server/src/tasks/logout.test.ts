import { tokenStorage } from '#src/storage/token.ts';
import { logout } from './logout.ts';

describe('logout', () => {
  it('ends the session, and an unknown token changes nothing', () => {
    tokenStorage.save('t1', 'a@x.io');
    tokenStorage.save('t2', 'b@x.io');

    logout('t1');
    logout('unknown');

    expect(tokenStorage.find('t1')).toBeUndefined();
    expect(tokenStorage.find('t2')).toBe('b@x.io');
  });
});
