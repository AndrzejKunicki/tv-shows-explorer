import { renderHookWithStore } from '@src/store/testStore';
import { createStore } from '@src/store/store';
import { userSet } from '@src/store/user/userSlice';
import { usePresenter } from './usePresenter';

it('tells who the user is and where the login brings them back', () => {
  const store = createStore();
  store.dispatch(userSet({ status: 'guest' }));

  const { result } = renderHookWithStore(() => usePresenter(), store);

  // renderHookWithStore starts at "/"
  expect(result.current).toEqual({ status: 'guest', loginState: { returnTo: '/' } });
});
