import { initialState, userReducer, userSet } from './userSlice';

describe('userSlice', () => {
  it('starts while the saved session is being checked', () => {
    expect(userReducer(undefined, { type: 'init' })).toEqual({ email: null, status: 'checking', isAdmin: false });
  });

  it('writes the given fields as they are', () => {
    expect(userReducer(initialState, userSet({ email: 'a@x.io', status: 'authorized' }))).toEqual({
      email: 'a@x.io',
      status: 'authorized',
      isAdmin: false,
    });
  });
});
