import { tokenStorage } from '#src/storage/token.ts';
import { findSessionUser } from './findSessionUser.ts';

const TOKEN = '98082e7b-ee94-48b8-84f2-13f01e3b1bde';
const OTHER_TOKEN = 'b2dbe1e0-f613-4c22-8493-a9c7618d7c4a';

it('finds the user of a live session only', () => {
  tokenStorage.clear();
  tokenStorage.save(TOKEN, 'a@x.io');

  expect(findSessionUser(TOKEN)).toBe('a@x.io');
  expect(findSessionUser(OTHER_TOKEN)).toBeUndefined();
  expect(findSessionUser(null)).toBeUndefined();
});
