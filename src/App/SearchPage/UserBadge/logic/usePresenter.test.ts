import { act } from '@testing-library/react';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet } from '@src/store/user/userSlice';
import { logOut } from './tasks/logOut';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/logOut', () => ({ logOut: vi.fn() }));

describe('UserBadge usePresenter', () => {
  it('is hidden while the saved session is being checked', () => {
    const { result } = renderHookWithStore(usePresenter);

    expect(result.current).toMatchObject({ isVisible: false, email: null });
  });

  it('shows the email of the logged-in user and logs out', () => {
    const store = createStore();
    store.dispatch(userSet({ email: 'ann@x.io', status: 'authorized' }));
    const { result } = renderHookWithStore(usePresenter, store);

    act(() => result.current.handleLogout());

    expect(result.current).toMatchObject({ isVisible: true, email: 'ann@x.io' });
    expect(logOut).toHaveBeenCalledTimes(1);
  });
});
