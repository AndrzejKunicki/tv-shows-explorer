import { tokenStorage } from '#src/storage/token.ts';
import { logout } from './logout.ts';

const TOKEN = '218aea4c-1f72-4fb1-9061-330066a98cbb';
const OTHER_TOKEN = 'aab51b76-9550-4dd2-9fcf-10b67a3ca9c7';

it('ends the session, and an unknown token changes nothing', () => {
  tokenStorage.save(TOKEN, 'a@x.io');
  tokenStorage.save(OTHER_TOKEN, 'b@x.io');

  logout(TOKEN);
  logout('unknown');

  expect(tokenStorage.find(TOKEN)).toBeUndefined();
  expect(tokenStorage.find(OTHER_TOKEN)).toBe('b@x.io');
});
