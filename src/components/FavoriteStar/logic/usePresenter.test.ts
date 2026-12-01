import { act } from '@testing-library/react';
import { favoritesSet } from '@src/store/favorites/favoritesSlice';
import { makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { useFavoriteClick } from './useFavoriteClick';
import { usePresenter } from './usePresenter';

vi.mock('./useFavoriteClick', () => ({ useFavoriteClick: vi.fn() }));

const show = { ...makeShow(1, []), name: 'Lost' };
const click = { isPending: false, isFilling: true, buttonRef: { current: null }, handleClick: vi.fn() };

describe('FavoriteStar usePresenter', () => {
  it('shows whether the show is a favorite, with the click of this star', () => {
    vi.mocked(useFavoriteClick).mockReturnValue(click);
    const store = createStore();
    const { result } = renderHookWithStore(() => usePresenter({ show }), store);

    expect(result.current).toEqual({ isFavorite: false, label: 'Add Lost to favorites', ...click });
    expect(useFavoriteClick).toHaveBeenCalledWith(show);

    act(() => {
      store.dispatch(favoritesSet({ items: [show], status: 'loaded' }));
    });

    expect(result.current).toMatchObject({ isFavorite: true, label: 'Remove Lost from favorites' });
  });
});
