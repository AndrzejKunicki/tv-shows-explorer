import type { ChangeEvent, FormEvent } from 'react';
import { useLocation, type InitialEntry } from 'react-router';
import { makeShow } from '@src/store/shows/testShows';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet } from '@src/store/user/userSlice';
import { createStore } from '@src/store/store';
import { trackEvent } from '@src/tasks/trackEvent';
import { showToast } from '@src/features/toasts';
import { addPendingFavorite } from './tasks/addPendingFavorite';
import { logIn } from './tasks/logIn';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/logIn', () => ({ logIn: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));
vi.mock('@src/features/toasts', () => ({ showToast: vi.fn() }));
vi.mock('./tasks/addPendingFavorite', () => ({ addPendingFavorite: vi.fn() }));

/** The presenter together with the current address, to see where it navigates. */
const renderPage = (store = createStore(), entry: InitialEntry = '/login') =>
  renderHookWithStore(() => ({ page: usePresenter(), path: useLocation().pathname }), store, entry);
const submit = { preventDefault: vi.fn() } as unknown as FormEvent<HTMLFormElement>;
const type = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;

beforeEach(() => {
  // A successful login unless a test says otherwise
  vi.mocked(logIn).mockReset().mockResolvedValue({});
  vi.mocked(trackEvent).mockReset();
  vi.mocked(showToast).mockReset();
  vi.mocked(addPendingFavorite).mockReset().mockResolvedValue({ data: null });
});

it('logs in with the typed email and goes back to the search', async () => {
  const { result } = renderPage();

  act(() => result.current.page.handleChange(type('ann@x.io')));
  await act(() => result.current.page.handleSubmit(submit));

  expect(logIn).toHaveBeenCalledWith('ann@x.io');
  expect(result.current.path).toBe('/');
  expect(result.current.page.isPending).toBe(false);
});

it('shows the error, stays on the page and clears the error when the email changes', async () => {
  vi.mocked(logIn).mockResolvedValue({ error: 'Enter a valid email' });
  const { result } = renderPage();

  await act(() => result.current.page.handleSubmit(submit));

  expect(result.current.page.error).toBe('Enter a valid email');

  act(() => result.current.page.handleChange(type('ann@x.io')));

  expect(result.current.page.error).toBeNull();
});

it('tells who is logged in already', () => {
  const store = createStore();
  store.dispatch(userSet({ email: 'bob@x.io', status: 'authorized', isAdmin: false }));

  const { result } = renderPage(store);

  expect(result.current.page.currentEmail).toBe('bob@x.io');
});

it('records the page view and how the login ended', async () => {
  vi.mocked(logIn).mockResolvedValueOnce({ error: 'Enter a valid email' }).mockResolvedValueOnce({});
  const { result } = renderPage();
  const submit = () => result.current.page.handleSubmit({ preventDefault: () => {} } as FormEvent<HTMLFormElement>);

  await act(submit);
  await act(submit);

  expect(vi.mocked(trackEvent).mock.calls).toEqual([
    ['page_viewed', { page: 'login' }],
    ['login_failed', { error: 'Enter a valid email' }],
    ['login_succeeded', {}],
  ]);
});

it('adds the show whose star the user clicked as a guest, and says so', async () => {
  vi.mocked(addPendingFavorite).mockResolvedValueOnce({ data: { show: { ...makeShow(4, []), name: 'Lost' }, wasAdded: true } });
  const { result } = renderPage();

  await act(() => result.current.page.handleSubmit(submit));

  expect(showToast).toHaveBeenCalledWith('"Lost" added to favorites', 'success');
  expect(trackEvent).toHaveBeenCalledWith('favorite_added', { showId: 4, showName: 'Lost', place: 'login' });
  expect(result.current.path).toBe('/');
});

it('tells when the clicked show could not be added, and still goes back to the search', async () => {
  vi.mocked(addPendingFavorite).mockResolvedValueOnce({ error: 'offline' });
  const { result } = renderPage();

  await act(() => result.current.page.handleSubmit(submit));

  expect(showToast).toHaveBeenCalledWith('Logged in, but the show was not added to favorites: offline', 'error');
  expect(result.current.path).toBe('/');
});

it('says the show clicked as a guest is a favorite already, and does not count it as added', async () => {
  vi.mocked(addPendingFavorite).mockResolvedValueOnce({ data: { show: { ...makeShow(4, []), name: 'Lost' }, wasAdded: false } });
  const { result } = renderPage();

  await act(() => result.current.page.handleSubmit(submit));

  expect(showToast).toHaveBeenCalledWith('"Lost" is already in your favorites', 'success');
  expect(trackEvent).not.toHaveBeenCalledWith('favorite_added', expect.anything());
});

it('goes back to the page that sent the guest here', async () => {
  const { result } = renderPage(createStore(), { pathname: '/login', state: { returnTo: '/buy-ticket/7/cinema' } });
  expect(result.current.page.isReturning).toBe(true);

  await act(() => result.current.page.handleSubmit(submit));

  expect(result.current.path).toBe('/buy-ticket/7/cinema');
});
