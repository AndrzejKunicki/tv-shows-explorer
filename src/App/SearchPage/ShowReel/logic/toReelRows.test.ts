import { withPoster } from '@src/store/discover/testState';
import { REEL_POSTERS_PER_ROW, REEL_ROWS, toReelRows } from './toReelRows';

const manyShows = Array.from({ length: 60 }, (_, index) => withPoster(index + 1, (index % 9) + 1));

describe('toReelRows', () => {
  it('splits the top rated posters into rows, each repeated twice for a seamless loop', () => {
    const rows = toReelRows(manyShows);

    expect(rows).toHaveLength(REEL_ROWS);
    rows.forEach((row) => expect(row.posters).toHaveLength(REEL_POSTERS_PER_ROW * 2));
  });

  it('keeps the order chosen by the server, starting with the first show', () => {
    const shows = [withPoster(1, 5), withPoster(2, 9.5), ...manyShows.slice(2, 12)];

    expect(toReelRows(shows)[0].posters[0].imageUrl).toBe('medium-1.jpg');
  });

  it('uses only as many shows as the wall holds', () => {
    const urls = toReelRows(manyShows).flatMap((row) => row.posters.map((poster) => poster.imageUrl));

    expect(new Set(urls).size).toBe(REEL_ROWS * REEL_POSTERS_PER_ROW);
  });

  it('marks some posters as playing', () => {
    const posters = toReelRows(manyShows).flatMap((row) => row.posters);

    expect(posters.some((poster) => poster.isPlaying)).toBe(true);
    expect(posters.every((poster) => poster.isPlaying)).toBe(false);
  });

  it('returns no rows when there are too few posters to fill the wall', () => {
    expect(toReelRows(manyShows.slice(0, 3))).toEqual([]);
  });

  it('gives every poster a unique key', () => {
    const keys = toReelRows(manyShows).flatMap((row) => row.posters.map((poster) => poster.key));

    expect(new Set(keys).size).toBe(keys.length);
  });
});
