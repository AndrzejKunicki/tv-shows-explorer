import { getFavoritesMessage } from './getFavoritesMessage';

describe('getFavoritesMessage', () => {
  it('tells a guest to log in, and shows loading, failure and an empty list', () => {
    expect(getFavoritesMessage('guest', 'idle', 0)).toBe('Log in to keep your favorite shows.');
    expect(getFavoritesMessage('checking', 'idle', 0)).toBe('Loading favorites…');
    expect(getFavoritesMessage('authorized', 'failed', 2)).toBe('Could not load favorites. Try again later.');
    expect(getFavoritesMessage('authorized', 'loaded', 0)).toBe('No favorites yet. Tap the star on any show to add it.');
  });

  it('has nothing to say when the list is shown', () => {
    expect(getFavoritesMessage('authorized', 'loaded', 2)).toBeNull();
  });
});
