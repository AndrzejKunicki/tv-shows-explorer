import { useLocation } from 'react-router';
import { makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet, type UserStatus } from '@src/store/user/userSlice';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { showToast } from '@src/tasks/showToast';
import { rememberPendingFavorite } from './tasks/rememberPendingFavorite';
import { trackFavoriteClick } from './tasks/trackFavoriteClick';
import { toggleFavorite } from './tasks/toggleFavorite';
import { flyToFavorites } from './flyToFavorites';
import { useFavoriteClick } from './useFavoriteClick';

vi.mock('@src/tasks/showToast', () => ({ showToast: vi.fn() }));
vi.mock('./tasks/toggleFavorite', () => ({ toggleFavorite: vi.fn() }));
vi.mock('./tasks/trackFavoriteClick', () => ({ trackFavoriteClick: vi.fn() }));
vi.mock('./tasks/rememberPendingFavorite', () => ({ rememberPendingFavorite: vi.fn() }));
vi.mock('./flyToFavorites', () => ({ flyToFavorites: vi.fn().mockResolvedValue(undefined) }));
const toggleFavoriteMock = vi.mocked(toggleFavorite);
const show = { ...makeShow(1, []), name: 'Lost' };

/** The star in the results (and the current address) for a user with the given status, logged in by default. */
const renderStar = (status: UserStatus = 'authorized', store = createStore()) => {
  store.dispatch(userSet({ email: status === 'authorized' ? 'ann@x.io' : null, status }));
  const rendered = renderHookWithStore(() => ({ ...useFavoriteClick(show, 'results'), path: useLocation().pathname }), store);

  return rendered;
};

const addConfirmed = () =>
  toggleFavoriteMock.mockImplementation(async (_show, waitBeforeAdding) => {
    await waitBeforeAdding?.();

    return { data: true };
  });

describe('useFavoriteClick', () => {
  beforeEach(() => {
    toggleFavoriteMock.mockReset();
    vi.mocked(showToast).mockReset();
    vi.mocked(flyToFavorites).mockReset().mockResolvedValue(undefined);
  });

  it('gives the task the flight of this star, and shows the toast only after it', async () => {
    addConfirmed();
    let toastsWhileFlying = -1;
    const { result } = renderStar();
    const button = (result.current.buttonRef.current = document.createElement('button'));
    vi.mocked(flyToFavorites).mockImplementationOnce(async () => {
      toastsWhileFlying = vi.mocked(showToast).mock.calls.length;
    });

    await act(() => result.current.handleClick());

    expect(toggleFavoriteMock).toHaveBeenCalledWith(show, expect.any(Function));
    expect(flyToFavorites).toHaveBeenCalledWith(button);
    expect(toastsWhileFlying).toBe(0);
    expect(showToast).toHaveBeenCalledWith('"Lost" added to favorites', 'success');
  });

  it.each([
    [{ data: false }, '"Lost" removed from favorites', 'success', '/'],
    [{ error: 'API error: 502' }, 'Could not update favorites: API error: 502', 'error', '/'],
    [{ error: SESSION_ENDED }, 'Your session has ended. Log in again', 'error', '/login'],
  ] as const)('after %o shows "%s" (%s) and is at %s', async (taskResult, message, tone, path) => {
    toggleFavoriteMock.mockResolvedValue(taskResult);
    const { result } = renderStar();

    await act(() => result.current.handleClick());

    expect(showToast).toHaveBeenCalledWith(message, tone);
    expect(trackFavoriteClick).toHaveBeenCalledWith(show, 'results', taskResult);
    expect(result.current.path).toBe(path);
  });

  it('sends a guest to log in, and ignores clicks while the session is being checked', async () => {
    const guest = renderStar('guest');
    const checking = renderStar('checking');

    await act(() => checking.result.current.handleClick());
    await act(() => guest.result.current.handleClick());

    expect(toggleFavoriteMock).not.toHaveBeenCalled();
    expect(vi.mocked(showToast).mock.calls).toEqual([['Log in to add shows to your favorites', 'error']]);
    expect(trackFavoriteClick).toHaveBeenCalledWith(show, 'results', 'guest');
    expect(rememberPendingFavorite).toHaveBeenCalledWith(show);
    expect(guest.result.current.path).toBe('/login');
  });

  it('ignores clicks while the server answers and during the flight', async () => {
    let [answer, land] = [() => {}, () => {}];
    const serverAnswer = new Promise<void>((resolve) => (answer = resolve));
    toggleFavoriteMock.mockImplementation(async (_show, waitBeforeAdding) => {
      await serverAnswer;
      await waitBeforeAdding?.();

      return { data: true };
    });
    vi.mocked(flyToFavorites).mockReturnValueOnce(new Promise<void>((resolve) => (land = resolve)));
    const { result } = renderStar();

    let click = Promise.resolve();
    act(() => {
      click = result.current.handleClick();
    });
    await act(() => result.current.handleClick());
    await act(async () => answer());
    await act(() => result.current.handleClick());

    expect(result.current).toMatchObject({ isPending: true, isFilling: true });
    expect(toggleFavoriteMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      land();
      await click;
    });

    expect(result.current).toMatchObject({ isPending: false, isFilling: false });
  });
});
