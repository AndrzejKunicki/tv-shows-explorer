import { withPoster } from '@src/store/discover/testState';
import { makeShow } from '@src/store/shows/testShows';
import { formatRating, getPosterUrl, getPremiereYear, joinMeta } from './show';

describe('show utils', () => {
  const show = { ...withPoster(1, 7.25), premiered: '2008-01-20' };

  it('read the premiere year, the rating and the poster', () => {
    expect(getPremiereYear(show)).toBe('2008');
    expect(formatRating(show)).toBe('7.3');
    expect(getPosterUrl(show)).toBe('medium-1.jpg');
  });

  it('give nothing for missing data', () => {
    const bare = { ...makeShow(2, []), premiered: null, image: null, rating: { average: null } };

    expect(getPremiereYear(bare)).toBeUndefined();
    expect(formatRating(bare)).toBeNull();
    expect(getPosterUrl(bare)).toBeNull();
  });

  it('join the facts that are there', () => {
    expect(joinMeta(['2008', null, 'English', undefined, ''])).toBe('2008 · English');
  });
});
