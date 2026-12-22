import { getSearchMessage } from './getSearchMessage';

describe('getSearchMessage', () => {
  it('tells what the search is doing', () => {
    expect(getSearchMessage('loading', 'lost', 0, null)).toBe('Searching…');
    expect(getSearchMessage('failed', 'lost', 0, 'offline')).toBe('Something went wrong: offline');
    expect(getSearchMessage('succeeded', 'zzz', 0, null)).toBe(
      'No shows found for "zzz". Try another title, or pick something below.',
    );
  });

  it('has nothing to say when there are results or no search', () => {
    expect(getSearchMessage('succeeded', 'lost', 3, null)).toBeNull();
    expect(getSearchMessage('idle', '', 0, null)).toBeNull();
  });
});
