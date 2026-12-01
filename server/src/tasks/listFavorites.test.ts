import { makeShow } from '#src/api/testShows.ts';
import { favoriteStorage } from '#src/storage/favorite.ts';
import { listFavorites } from './listFavorites.ts';

describe('listFavorites', () => {
  beforeEach(() => {
    favoriteStorage.clear();
  });

  it('returns the favorite shows of the user, the most recently added first', () => {
    favoriteStorage.save('ann@x.io', makeShow(1, []), 1000);
    favoriteStorage.save('ann@x.io', makeShow(2, []), 3000);
    favoriteStorage.save('ann@x.io', makeShow(3, []), 2000);
    favoriteStorage.save('bob@x.io', makeShow(4, []), 4000);

    expect(listFavorites('ann@x.io').map((show) => show.id)).toEqual([2, 3, 1]);
  });

  it('returns an empty list without favorites', () => {
    expect(listFavorites('ann@x.io')).toEqual([]);
  });
});
