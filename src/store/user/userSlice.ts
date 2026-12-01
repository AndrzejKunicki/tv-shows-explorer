import { createDataSlice } from '@src/store/createDataSlice';

/** `checking` until the saved session is checked at start, so a logged-in user never sees the guest view. */
export type UserStatus = 'checking' | 'guest' | 'authorized';

/** The current user: needed by the header, the stars and the favorites. */
export interface UserState {
  email: string | null;
  status: UserStatus;
}

export const initialState: UserState = { email: null, status: 'checking' };

export const { reducer: userReducer, set: userSet } = createDataSlice('user', initialState);
