import { tokenStorage } from '#src/storage/token.ts';
import { findSessionUser } from './findSessionUser.ts';

describe('findSessionUser', () => {
  it('finds the user of a live session only', () => {
    tokenStorage.clear();
    tokenStorage.save('t1', 'a@x.io');

    expect(findSessionUser('t1')).toBe('a@x.io');
    expect(findSessionUser('t2')).toBeUndefined();
    expect(findSessionUser(null)).toBeUndefined();
  });
});
