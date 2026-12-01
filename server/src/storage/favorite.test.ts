import { makeShow } from '#src/api/testShows.ts';
import { favoriteStorage } from './favorite.ts';

describe('favoriteStorage', () => {
  beforeEach(() => {
    favoriteStorage.clear();
  });

  it('is empty at first', () => {
    expect(favoriteStorage.list('a@x.io')).toEqual([]);
    expect(favoriteStorage.find('a@x.io', 1)).toBeUndefined();
  });

  it('saves a show with the time it was added, separately for every user', () => {
    favoriteStorage.save('a@x.io', makeShow(1, []), 1000);

    expect(favoriteStorage.find('a@x.io', 1)).toEqual({ show: makeShow(1, []), addedAt: 1000 });
    expect(favoriteStorage.list('a@x.io')).toHaveLength(1);
    expect(favoriteStorage.list('b@x.io')).toEqual([]);
  });

  it('keeps one entry per show', () => {
    favoriteStorage.save('a@x.io', makeShow(1, []), 1000);
    favoriteStorage.save('a@x.io', makeShow(1, []), 2000);

    expect(favoriteStorage.list('a@x.io')).toEqual([{ show: makeShow(1, []), addedAt: 2000 }]);
  });

  it('removes a show of one user and clears everything', () => {
    favoriteStorage.save('a@x.io', makeShow(1, []), 1000);
    favoriteStorage.save('b@x.io', makeShow(1, []), 1000);

    favoriteStorage.remove('a@x.io', 1);
    favoriteStorage.remove('c@x.io', 1);

    expect(favoriteStorage.find('a@x.io', 1)).toBeUndefined();
    expect(favoriteStorage.find('b@x.io', 1)).toBeDefined();

    favoriteStorage.clear();

    expect(favoriteStorage.list('b@x.io')).toEqual([]);
  });
});
