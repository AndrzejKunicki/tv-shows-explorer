import { favoritesSet } from '@src/store/favorites/favoritesSlice';
import { makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { trackEvent } from '@src/tasks/trackEvent';
import { usePresenter } from './usePresenter';

vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

describe('Favorites usePresenter', () => {
  it('shows the number of favorites', () => {
    const store = createStore();
    store.dispatch(favoritesSet({ items: [makeShow(1, []), makeShow(2, [])] }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current).toMatchObject({ count: 2, buttonLabel: 'Favorites: 2 shows' });
  });

  it('uses the singular for one favorite', () => {
    const store = createStore();
    store.dispatch(favoritesSet({ items: [makeShow(1, [])] }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.buttonLabel).toBe('Favorites: 1 show');
  });

  it('opens and closes the list', () => {
    const { result } = renderHookWithStore(usePresenter);

    act(() => result.current.handleToggle());

    expect(result.current.isOpen).toBe(true);

    act(() => result.current.handleClose());

    expect(result.current.isOpen).toBe(false);
  });

  it('closes the open list on Escape', () => {
    const { result } = renderHookWithStore(usePresenter);
    act(() => result.current.handleToggle());

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(result.current.isOpen).toBe(true);

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(result.current.isOpen).toBe(false);
  });

  it('returns keyboard focus to the button when the list closes', () => {
    const { result } = renderHookWithStore(usePresenter);
    const button = document.createElement('button');
    document.body.append(button);
    result.current.buttonRef.current = button;
    act(() => result.current.handleToggle());

    act(() => result.current.handleClose());

    expect(document.activeElement).toBe(button);
    button.remove();
  });

  it('records opening the list, not closing it', () => {
    const { result } = renderHookWithStore(usePresenter);

    act(() => result.current.handleToggle());
    act(() => result.current.handleToggle());

    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith('favorites_opened', { count: 0 });
  });
});
