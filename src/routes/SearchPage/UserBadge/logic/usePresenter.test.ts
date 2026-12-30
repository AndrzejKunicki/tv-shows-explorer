import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet } from '@src/store/user/userSlice';
import { useFeatureFlag } from '@src/features/feature-flags';
import { trackEvent } from '@src/tasks/trackEvent';
import { logOut } from './tasks/logOut';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/logOut', () => ({ logOut: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));
vi.mock('@src/features/feature-flags', () => ({ useFeatureFlag: vi.fn() }));

it('is hidden while the saved session is being checked', () => {
  const { result } = renderHookWithStore(usePresenter);

  expect(result.current).toMatchObject({ isVisible: false, email: null });
});

it('shows the email of the logged-in user and logs out', () => {
  const store = createStore();
  store.dispatch(userSet({ email: 'ann@x.io', status: 'authorized', isAdmin: true }));
  const { result } = renderHookWithStore(usePresenter, store);

  act(() => result.current.handleLogout());

  expect(result.current).toMatchObject({ isVisible: true, email: 'ann@x.io', isAdmin: true });
  expect(logOut).toHaveBeenCalledTimes(1);
  expect(trackEvent).toHaveBeenCalledWith('logged_out', {});
});

it('offers the tickets only while tickets are on', () => {
  vi.mocked(useFeatureFlag).mockReturnValue('on');
  const { result, rerender } = renderHookWithStore(usePresenter);
  expect(useFeatureFlag).toHaveBeenCalledWith('buy-ticket');
  expect(result.current.hasTickets).toBe(true);

  vi.mocked(useFeatureFlag).mockReturnValue('off');
  rerender();

  expect(result.current.hasTickets).toBe(false);
});
