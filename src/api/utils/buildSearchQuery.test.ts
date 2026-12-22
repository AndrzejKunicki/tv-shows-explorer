import { buildSearchQuery } from './buildSearchQuery';

describe('buildSearchQuery', () => {
  it('encodes the query, the sort order and the page', () => {
    expect(buildSearchQuery({ query: 'law & order', genre: null, sort: 'rating', page: 2 })).toBe(
      'q=law+%26+order&sort=rating&page=2',
    );
  });

  it('adds the genre when one is selected', () => {
    expect(buildSearchQuery({ query: 'lost', genre: 'Science-Fiction', sort: 'relevance', page: 1 })).toBe(
      'q=lost&sort=relevance&page=1&genre=Science-Fiction',
    );
  });
});
