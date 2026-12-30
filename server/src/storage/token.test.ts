import { tokenStorage } from './token.ts';

const TOKEN = 'dc32ae96-0737-4e2b-aec2-d64ea0ecdfce';
const OTHER_TOKEN = 'ed0dbe14-f6b9-4fe2-b708-0dad59eda887';

beforeEach(() => {
  tokenStorage.clear();
});

it('saves, finds and removes a session', () => {
  tokenStorage.save(TOKEN, 'a@x.io');

  expect(tokenStorage.find(TOKEN)).toBe('a@x.io');

  tokenStorage.remove(TOKEN);

  expect(tokenStorage.find(TOKEN)).toBeUndefined();
});

it('clears all sessions', () => {
  tokenStorage.save(TOKEN, 'a@x.io');
  tokenStorage.save(OTHER_TOKEN, 'b@x.io');

  tokenStorage.clear();

  expect(tokenStorage.find(OTHER_TOKEN)).toBeUndefined();
});
