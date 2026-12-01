import { makeShow } from '#src/api/testShows.ts';
import { favoriteStorage } from '#src/storage/favorite.ts';
import { removeFavorite } from './removeFavorite.ts';

describe('removeFavorite', () => {
  beforeEach(() => {
    favoriteStorage.clear();
  });

  it("removes the show from the user's favorites only", () => {
    favoriteStorage.save('ann@x.io', makeShow(1, []), 1000);
    favoriteStorage.save('ann@x.io', makeShow(2, []), 1000);
    favoriteStorage.save('bob@x.io', makeShow(1, []), 1000);

    removeFavorite('ann@x.io', 1);

    expect(favoriteStorage.list('ann@x.io').map((entry) => entry.show.id)).toEqual([2]);
    expect(favoriteStorage.list('bob@x.io')).toHaveLength(1);
  });

  it('changes nothing for a show that is not a favorite', () => {
    favoriteStorage.save('ann@x.io', makeShow(1, []), 1000);

    removeFavorite('ann@x.io', 5);

    expect(favoriteStorage.list('ann@x.io')).toHaveLength(1);
  });
});
