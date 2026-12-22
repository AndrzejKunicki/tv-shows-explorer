import { isSortBy } from './isSortBy';

describe('isSortBy', () => {
  const options = [{ value: 'relevance' as const }, { value: 'rating' as const }];

  it('accepts only the offered sort orders', () => {
    expect(isSortBy('rating', options)).toBe(true);
    expect(isSortBy('name', options)).toBe(false);
  });
});
