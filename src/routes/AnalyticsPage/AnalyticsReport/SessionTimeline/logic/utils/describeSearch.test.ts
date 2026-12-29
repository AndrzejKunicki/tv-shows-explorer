import { describeSearch } from './describeSearch';

const search = { query: 'murder', genre: null, sort: 'relevance', page: 1, pageCount: 4, total: 10 };

describe('describeSearch', () => {
  it.each([
    [{ trigger: 'typing' }, 'Searched for "murder": 10 results'],
    [{ trigger: 'typing', total: 0 }, 'Searched for "murder": nothing found'],
    [{ trigger: 'typing', total: 1 }, 'Searched for "murder": 1 result'],
    [{ trigger: 'suggestion' }, 'Picked "murder" from "Popular on TV today": 10 results'],
    [{ trigger: 'genre', genre: 'Crime', pageCount: 3 }, 'Filtered "murder" by Crime: 3 pages'],
    [{ trigger: 'genre', genre: 'Crime', pageCount: 1 }, 'Filtered "murder" by Crime: 1 page'],
    [{ trigger: 'genre' }, 'Showed all genres for "murder"'],
    [{ trigger: 'sort', sort: 'rating' }, 'Sorted "murder" by rating'],
    [{ trigger: 'sort' }, 'Sorted "murder" by best match'],
    [{ trigger: 'next_page', page: 2 }, 'Went to page 2 of 4 for "murder"'],
    [{ trigger: 'previous_page' }, 'Went back to page 1 of 4 for "murder"'],
    [{ trigger: 'unknown' }, 'Searched for "murder": 10 results'],
  ])('describes %o', (props, text) => {
    expect(describeSearch({ ...search, ...props })).toBe(text);
  });
});
