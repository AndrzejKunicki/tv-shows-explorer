import { createStore } from '@src/store/store';
import { selectUserEmail, selectUserStatus } from './selectors';
import { userSet } from './userSlice';

describe('user selectors', () => {
  it('return the email and the status', () => {
    const store = createStore();
    store.dispatch(userSet({ email: 'a@x.io', status: 'authorized' }));

    expect(selectUserEmail(store.getState())).toBe('a@x.io');
    expect(selectUserStatus(store.getState())).toBe('authorized');
  });
});
